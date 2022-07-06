import JSEncrypt from 'jsencrypt'

let priKeyStr = '';
let pubKeyStr = 'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCf5R/9XdzzFuFusTtmcRZzLl6EgcDgYV5Jo2AfxNL48UCjJl2SJlGImloxPm6rmq7y7VitIvd0K8NVlXQ4oVm+50PTNrdutqyMVMesMQjPVz4dm6PviAp4fl/fm9i5OyRfQCY/jM6JDQqsswPkj+xPd1FLELB2AlRE6xpXsKFpSwIDAQAB';
let priKey = '-----BEGIN RSA PRIVATE KEY-----'+priKeyStr+'-----END RSA PRIVATE KEY-----';
let pubKey = '-----BEGIN PUBLIC KEY-----'+pubKeyStr+'-----END PUBLIC KEY-----';
let BitRSA = {
    //使用公钥加密
    encryption(str) {
        let encrypt = new JSEncrypt();
        encrypt.setPublicKey(pubKey);
        let encrypted = encrypt.encrypt(str);
        return encrypted
        console.log('加密后数据:%o', encrypted);

    },
    decrypt(str) {
        //使用私钥解密
        let decrypt = new JSEncrypt();
        decrypt.setPrivateKey(priKey);
        let uncrypted = decrypt.decrypt(str);
        return uncrypted;
        console.log('解密后数据:%o', uncrypted); // 张三

    }
}
export default BitRSA;
