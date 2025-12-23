const encryptBtn = document.getElementById("encrypt-btn")
const inputText = document.getElementById("input-text")
const keyInputs = Array.from(document.getElementsByClassName("key-input"))
let filteredText;
const alphabets = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
const output = document.getElementById("output")


const Encryption = (indexedPairs, keyNumbers) => {
    const ciphergroups = []
    for (let i = 0; i < indexedPairs.length; i++) {
        for (let j = 0; j < indexedPairs[i].length; j++) {
            let sum = 0
            sum += indexedPairs[i][0] * keyNumbers[j] + indexedPairs[i][1] * keyNumbers[j + 3] + indexedPairs[i][2] * keyNumbers[j + 6]
            ciphergroups.push(sum)
        }
    }

    const modcipherGroups = ciphergroups.map((cipher) => cipher % 26)

    const cipherAlphabets = modcipherGroups.map((modcipher) => {
        let value;
        alphabets.forEach((alphabet, index) => {
            if (index == modcipher) {
                value = alphabet
            }
        })
        return value
    })

    return cipherAlphabets
}

encryptBtn.onclick = () => {
    if (inputText.value === '') {
        alert("Please! Enter your inputText")
        return
    }
    let missing = false;
    keyInputs.forEach((number) => {

        if (number.value === "") {
            missing = true
        }

    })

    const keyNumbers = []
    keyInputs.forEach((number) => {
        keyNumbers.push(number.value)
    })

    if (missing) {
        alert("Make sure to enter all the entries of key matrix")
        return
    }
    const regex = /\s/g;
    filteredText = inputText.value.replace(regex, "");
    const plainArray = filteredText.split('');
    const indexedArray = plainArray.map((letter) => {
        let value;
        alphabets.forEach((alphabet, index) => {
            if (alphabet == letter.toUpperCase()) {
                value = index
            }
        })
        return value;
    })

    const indexedPairs = pairing(indexedArray);
    console.log(indexedPairs)
    const cipherAlphabets = Encryption(indexedPairs, keyNumbers)
    const outputText = cipherAlphabets.join("")


    output.innerHTML = `The Cipher Text after encription is <strong id="real-cipher">"${outputText}"</strong>`
}

const pairing = (array) => {
    const indexedPairs = [];
    const helperArray = [...array];
    if (array.length % 3 === 0) {
        for (let i = 1; i <= array.length / 3; i++) {
            indexedPairs.push(helperArray.splice(0, 3))
        }
        return indexedPairs;
    } else {
        for (let i = 1; i <= array.length / 3 + 1; i++) {
            indexedPairs.push(helperArray.splice(0, 3))
        }
        do {
            for (let i = 0; i < indexedPairs.length; i++) {
                if (i === indexedPairs.length - 1) {
                    indexedPairs[i].push(23)
                }
            }
        } while (indexedPairs[indexedPairs.length - 1].length !== 3)
        return indexedPairs;
    }
}



// decryption 

 

 
const mod = (n, m) => ((n % m) + m) % m

 
const determinant = (k) => {
    return (
        k[0] * (k[4]*k[8] - k[5]*k[7]) -
        k[1] * (k[3]*k[8] - k[5]*k[6]) +
        k[2] * (k[3]*k[7] - k[4]*k[6])
    )
}

 
const modInverse = (a, m) => {
    a = mod(a, m)
    for (let i = 1; i < m; i++) {
        if (mod(a * i, m) === 1) return i
    }
    return null
}

 const inverseKeyMatrix = (key) => {
    const det = determinant(key)
   const detInv = modInverse(mod(det, 26), 26)


    if (detInv === null) {
        alert("Key matrix is not invertible")
        return null
    }

    let adj = [
        key[4]*key[8] - key[5]*key[7],
        key[2]*key[7] - key[1]*key[8],
        key[1]*key[5] - key[2]*key[4],

        key[5]*key[6] - key[3]*key[8],
        key[0]*key[8] - key[2]*key[6],
        key[2]*key[3] - key[0]*key[5],

        key[3]*key[7] - key[4]*key[6],
        key[1]*key[6] - key[0]*key[7],
        key[0]*key[4] - key[1]*key[3]
    ]

    return adj.map(v => mod(v * detInv, 26))
}




 
const Decryption = (indexedPairs, invKey) => {
    const plainGroups = []

    indexedPairs.forEach(pair => {
        for (let j = 0; j < 3; j++) {
            let sum = 0
            sum += pair[0] * invKey[j]
            sum += pair[1] * invKey[j + 3]
            sum += pair[2] * invKey[j + 6]
            plainGroups.push(mod(sum, 26))
        }
    })

    return plainGroups.map(num => alphabets[num])
}




const decryptBtn = document.getElementById("decrypt-btn")

decryptBtn.onclick = () => {

    if (inputText.value === "") {
        alert("Please! Enter your cipher text")
        return
    }

    let missing = false
    keyInputs.forEach(k => {
        if (k.value === "") missing = true
    })

    if (missing) {
        alert("Make sure to enter all the entries of key matrix")
        return
    }

    
    const keyNumbers = keyInputs.map(k => Number(k.value))

    const invKey = inverseKeyMatrix(keyNumbers)
    if (!invKey) return

    
    const cipherArray = inputText.value
        .replace(/\s/g, "")
        .toUpperCase()
        .split("")
        .map(letter => alphabets.indexOf(letter))

    const indexedPairs = pairing(cipherArray)
    const plainAlphabets = Decryption(indexedPairs, invKey)

    output.innerHTML =
        `The Plain Text after decryption is <strong>"${plainAlphabets.join("")}"</strong>`
}
