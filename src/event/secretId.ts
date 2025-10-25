import CryptoJS from "crypto-js";

const key = process.env.keyId ?? "mm"

function encryptData(text: string){
    const encryptData = CryptoJS.AES.encrypt(text, key);
    return encryptData;
}

function decryptData(text:string){
    const decryptData = CryptoJS.AES.decrypt(text, key)
    return decryptData
}

export {encryptData, decryptData}