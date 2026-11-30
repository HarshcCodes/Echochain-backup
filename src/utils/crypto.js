/**
 * Cryptographic SHA-256 hash calculation and blockchain validation utilities
 */

// Pure JS SHA-256 implementation for maximum cross-environment resilience
function sha256Sync(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }

  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  const lengthProperty = 'length';
  let i, j;
  let result = '';

  const words = [];
  const asciiBitLength = ascii[lengthProperty] * 8;

  let hash = [];
  const k = [];
  let primeCounter = 0;

  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  hash = hash.slice(0, 8);

  ascii += '\x80';
  while ((ascii[lengthProperty] % 64) - 56) ascii += '\x00';
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return;
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
  words[words[lengthProperty]] = asciiBitLength;

  for (j = 0; j < words[lengthProperty]; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash;
    hash = hash.slice(0, 8);

    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];

      const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
      w[i] =
        i < 16
          ? w[i]
          : (w[i - 16] + s0 + w[i - 7] + s1) | 0;

      const s1h = rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25);
      const ch = (hash[4] & hash[5]) ^ (~hash[4] & hash[6]);
      const temp1 = (hash[7] + s1h + ch + k[i] + w[i]) | 0;
      const s0h = rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22);
      const maj = (hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]);
      const temp2 = (s0h + maj) | 0;

      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }

    for (i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (i = 0; i < 8; i++) {
    for (j = 3; j >= 0; j--) {
      const b = (hash[i] >> (8 * j)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return '0x' + result;
}

/**
 * Computes SHA-256 hash using Web Crypto API with synchronous fallback
 */
export async function computeSHA256(inputString) {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    try {
      const msgUint8 = new TextEncoder().encode(inputString);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      return '0x' + hashHex;
    } catch {
      // fallback
    }
  }
  return sha256Sync(inputString);
}

/**
 * Synchronous version for instant UI responsiveness and seed generation
 */
export function computeSHA256Sync(inputString) {
  return sha256Sync(inputString);
}

/**
 * Deterministically serialize block data to ensure reproducible hashing
 */
export function serializeBlockData({ index, timestamp, deviceId, eventType, actor, location, data, prevHash }) {
  return JSON.stringify({
    index,
    timestamp,
    deviceId,
    eventType,
    actor,
    location,
    data,
    prevHash
  });
}

/**
 * Compute the cryptographic hash for a block
 */
export function computeBlockHash(block) {
  const serialized = serializeBlockData({
    index: block.index,
    timestamp: block.timestamp,
    deviceId: block.deviceId,
    eventType: block.eventType,
    actor: block.actor,
    location: block.location,
    data: block.data,
    prevHash: block.prevHash
  });
  return sha256Sync(serialized);
}

/**
 * Validates the entire blockchain from genesis to latest block.
 * Checks:
 * 1. Genesis block has prevHash === "0x0000000000000000000000000000000000000000000000000000000000000000"
 * 2. Each block's prevHash matches the previous block's hash
 * 3. Each block's hash matches the recomputed SHA-256 hash
 * 4. Indexes are strictly sequential
 */
export function validateChain(chain) {
  const GENESIS_PREV_HASH = "0x0000000000000000000000000000000000000000000000000000000000000000";

  if (!chain || chain.length === 0) {
    return {
      isValid: false,
      invalidIndex: null,
      reason: "Chain is empty",
      checkedCount: 0
    };
  }

  for (let i = 0; i < chain.length; i++) {
    const current = chain[i];

    // Check index sequencing
    if (current.index !== i) {
      return {
        isValid: false,
        invalidIndex: i,
        block: current,
        reason: `Index mismatch at position ${i}. Expected ${i}, found ${current.index}.`
      };
    }

    // Check prevHash
    if (i === 0) {
      if (current.prevHash !== GENESIS_PREV_HASH) {
        return {
          isValid: false,
          invalidIndex: 0,
          block: current,
          reason: `Genesis block invalid prevHash. Expected ${GENESIS_PREV_HASH}, found ${current.prevHash}.`
        };
      }
    } else {
      const prev = chain[i - 1];
      if (current.prevHash !== prev.hash) {
        return {
          isValid: false,
          invalidIndex: i,
          block: current,
          reason: `Chain broken at Block #${current.index}. prevHash does not match Block #${prev.index}'s hash.`
        };
      }
    }

    // Recompute block hash
    const recomputedHash = computeBlockHash(current);
    if (current.hash !== recomputedHash) {
      return {
        isValid: false,
        invalidIndex: i,
        block: current,
        reason: `Cryptographic tamper detected at Block #${current.index}! Recorded hash ${current.hash.slice(0, 14)}... does not match recomputed hash ${recomputedHash.slice(0, 14)}...`
      };
    }
  }

  return {
    isValid: true,
    invalidIndex: null,
    checkedCount: chain.length,
    reason: `All ${chain.length} blocks successfully verified with SHA-256 cryptographic proofs.`
  };
}
