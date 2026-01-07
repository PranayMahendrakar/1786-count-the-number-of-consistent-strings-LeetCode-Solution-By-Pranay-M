/**
 * @param {string} allowed
  * @param {string[]} words
   * @return {number}
    */
    var countConsistentStrings = function(allowed, words) {
        const set = new Set(allowed);
            let count = 0;
                for (const word of words) {
                        let valid = true;
                                for (const c of word) {
                                            if (!set.has(c)) {
                                                            valid = false;
                                                                            break;
                                                                                        }
                                                                                                }
                                                                                                        if (valid) count++;
                                                                                                            }
                                                                                                                return count;
                                                                                                                };