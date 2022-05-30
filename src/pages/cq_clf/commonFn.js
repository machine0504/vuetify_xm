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
function biangengguanxi(ywbh,sjywmc){
    return new Promise(resolove=>{
        Vue.prototype.$http.post('/create/sup/trade',{ywbh:ywbh,name:sjywmc})
    })
}
export  {
    saveInfoFn
}