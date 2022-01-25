import Vue from 'vue';
export default async function qianziqianzhang(ywbh,addParentFileNumt,keyWordt,callback,yjnr){
    let grInfo = JSON.parse(localStorage.getItem("_userinfo"))
    let yjnrt = yjnr
    await Vue.prototype.$api.queryhtpage({ywbh:ywbh})
    Vue.prototype.$loading.show()
    Vue.prototype.$http.post('/adiAllPost/dsj-dzyq-scqzwj',
        {ywbh:ywbh,addParentFileNum:addParentFileNumt,keyWord:keyWordt,
        addUserNum:grInfo.zjhm,addUserName:grInfo.grqch,addUserPhone:grInfo.lxdh,content:yjnr})
        .then(async res=>{
            Vue.prototype.$loading.show()
            await Vue.prototype.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:ywbh,flowId:res.flowId})
            if(res.isFinish){
                Vue.prototype.$loading.show()
                await Vue.prototype.$http.post('/jgdzqz/tldzqzxz',{ywbh:ywbh},{bitload:false})
                Vue.prototype.$loading.show()
                if(callback){
                    callback()
                }
            }else{
                Vue.prototype.$bit.router.push('/qianziiframe?ywbh='+ywbh+'&yjnr='+yjnrt)
               
            }
        })


}