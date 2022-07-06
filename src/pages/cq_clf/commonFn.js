import Vue from 'vue';
//保存预存数据且保存业务数据方法 参数分别需要 业务数据七大段 预存数据对象和预存数据数组

async function saveInfoFn(ywData,ycData,ycArr,callback){
    ycArr.forEach(obj=>{
        for(let key in ycData){
            if(obj.name==key){
                obj.data = ycData[key]
            }
        }
    })
    //预存数据保存
    console.log(ycArr)
    await Vue.prototype.$http.post('/v2/business/save/pre/store',[...ycArr])
    await Vue.prototype.$api.saveData(ywData)
    if(callback){
        callback()
    }
}

function analyzeIDCard(IDCard){
    //获取用户身份证号码
    var userCard = IDCard;
    //如果身份证号码为undefind则返回空
    if(!userCard){
        return false;
    }
    //获取出生年月日
    var yearBirth = userCard.substring(6,10);
    var monthBirth = userCard.substring(10,12);
    var dayBirth = userCard.substring(12,14);
    //获取当前年月日并计算年龄
    var myDate = new Date();
    var monthNow = myDate.getMonth() + 1;
    var dayNow = myDate.getDate();
    var age = myDate.getFullYear() - yearBirth;
    if(monthNow < monthBirth || (monthNow == monthBirth && dayNow < dayBirth)){
        age--;
    }
    if (age >= 18) { return true; }
    return false;
}

export  {
    saveInfoFn,
    analyzeIDCard
}