export default function (code) {
		if(code == void 0){return null}
   const DICTIONARY = [
        '2','3','4','5','6','7','8','9','A','B',
            'C','D','E','F','G','H','J','K','L','M',
            'N','P','Q','R','S','T','U','V','W','X',
            'Y','Z'
    ];
   const DICTIONARY_BIT_LENGTH = 5;

   let getCharIndex = function (char){
     return  DICTIONARY.findIndex( val => val === char)
   }


   let  codeChars = code.trim().replace('/ /g', '').toUpperCase();
    if (code.length !== 7) {
        return null
    }
    let resultIntList = []
    let preLeftLength = 0, preLeft = 0;
    for(let i = 0; i < codeChars.length; i++){
        let current = getCharIndex(codeChars[i]);
        let currentLength = DICTIONARY_BIT_LENGTH;
        //拼接上次遗留
        if(preLeftLength > 0){
            current += preLeft << DICTIONARY_BIT_LENGTH;
            currentLength += preLeftLength;

        }
        //转换位int
        let currentLeftLength = currentLength % 8;
        for(let y = Math.floor(currentLength / 8); y > 0 ; y--){
            let moveLength = (y -1) * 8 + currentLeftLength;
            let oneChar = current >> moveLength;
            current -= oneChar << moveLength;
            // console.log(oneChar)
            resultIntList.push(oneChar);
        }
        //保存多余位
        preLeftLength = currentLeftLength;
        preLeft = current;
    }
    if(preLeftLength > 0){
        resultIntList[resultIntList.length - 1 ] = resultIntList[resultIntList.length - 1] + preLeft
    }

    return resultIntList.join('.')

}
