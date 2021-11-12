

import Vue from 'vue'
export let dwgl =   ()=>{
    return new Promise((resolve,reject)=>{
        let grInfo =  JSON.parse(localStorage.getItem('_userinfo'))
        let data = {}
        let jdrData = []
        data.jd_gr = []
        data.hd = {};
        let kfqyInfo = {
            grxx:[]
        }

        Vue.prototype.$api.getDwInfo({ dwqch: grInfo.dwinfo.dwqch, zjhm: grInfo.dwinfo.zjhm ? grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
            kfqyInfo = {...res}
            kfqyInfo.fddbr.grxh = null;
            kfqyInfo.fddbr.dwxh = null;
            kfqyInfo.dwlb = '开发企业'
            kfqyInfo.grxx = [kfqyInfo.fddbr]
            kfqyInfo.dwxh = null
            kfqyInfo.dwqch = grInfo.dwinfo.dwqch
            kfqyInfo.grlb = '出让方'
            kfqyInfo.qllb = '所有权'
            kfqyInfo.zjlb = '统一社会信用代码'
            
            delete kfqyInfo.fddbr
            delete kfqyInfo.js

            let ss = JSON.parse(JSON.stringify(grInfo))
            delete ss.dwinfo
            ss.grlb = '法定代理人'
            ss.grxh = null
            ss.dwxh = null
            
            kfqyInfo.grxx.push({
                grlb:"项目负责人",
                js:'项目负责人',
                zjlb:"居民身份证"
            })
            kfqyInfo.grxx.push({
                grlb:"法定代理人",
                js:'法定代理人',
                zjlb:"居民身份证",
                grqch:ss.grqch,
                lxdh:ss.lxdh,
                zjhm:ss.zjhm,
            })
            data.jd_gr.push(kfqyInfo)
            
            Vue.prototype.$http.get("/v1/user/getSession").then(res1 => {
                let aaa = {};
                if(res1.dwinfo){
                    aaa.grlb = "出让方";
                    aaa.grqch = res1.dwinfo.dwqch;
                    aaa.zjhm = res1.dwinfo.zjhm;
                    aaa.zjlb = res1.dwinfo.zjlb;
                    aaa.lxdh = res1.dwinfo.lxdh;
                    aaa.wxno = res1.userinfo.wxno;
                }else{
                    aaa.grlb = "出让方";
                    aaa.grqch = res1.userinfo.grqch;
                    aaa.zjhm = res1.userinfo.zjhm;
                    aaa.zjlb = res1.userinfo.zjlb;
                    aaa.lxdh = res1.userinfo.lxdh;
                    aaa.wxno = res1.userinfo.wxno;
                }
                jdrData.push(aaa);

                data.jd_ql = {};
                data.jd_ql.syq = [];
                data.jd_ql.dyq = [];
                data.jd_ql.xzq = [];
                data.jd_ql.yyq = [];
                for(let i = 0; jdrData.length > i; i++){
                    if(jdrData[i].grlb == "出让方"){//出让方
                        let syq = {...jdrData[i],qllb:"所有权",gyqk:"单独所有"};
                        data.jd_ql.syq.push(syq);
                        syq.qllb = "抵押权"
                        data.jd_ql.dyq.push(syq);
                        syq.qllb = "限制权"
                        data.jd_ql.xzq.push(syq);
                        syq.qllb = "用益权"
                        data.jd_ql.yyq.push(syq);
                    }
                }

                data.jd_f = {}
                data.jd_f.zl = ''
                data.jd_f.zhlist = []
                data.jd_f.zhlist.push({
                    zl:'',
                    zhdjdydm:'999999',
                    wylx:null
                })
                data.jd_f.zhlist[0].hlist= []
                data.jd_f.zhlist[0].hlist.push({zl:'房屋虚拟坐落',hdjdydm:'999999'})
                resolve(data)
            })
        });	
    })
}
export let queryInfo =(data,listdata)=>{
     //土地成本自动从楼面单价取值
     if(data.jd_f!=null){
        if(  data.jd_f.zhlist[0].tdcb==''||data.jd_f.zhlist[0].tdcb==null||data.jd_f.zhlist[0].tdcb==undefined){
            data.jd_f.zhlist[0].tdcb = data.jd_f.lmdj
        }
     }
     
    
     //分别从那里取值
     listdata.forEach(yq => {
        if(yq.sm.suoshu=='jd_gr'){
            yq.fzxxList.forEach(fz=>{
                fz.ziduanList.forEach(ziduan=>{
                    data.jd_gr.forEach(kaifaqiye=>{
                        if(kaifaqiye.dwlb=='开发企业'){
                            if(ziduan.sm.grlb!=''&&ziduan.sm.grlb!=undefined){
                                kaifaqiye.grxx.forEach(item=>{
                                    if(item.grlb == ziduan.sm.grlb){
                                        ziduan.modelVal = item[ziduan.zdywmc] 
                                    }
                                })
                            }else{
                                ziduan.modelVal = kaifaqiye[ziduan.zdywmc] 
                            }
                        }
                    })
                })
            })
        }
        if(yq.sm.suoshu=='jd_f'){
            if(data.jd_f){
                if(data.jd_f.pq!=''&&data.jd_f.pq!=undefined){
                    if(data.jd_f.pq.indexOf('/')>-1){
                        data.jd_f.fpq = data.jd_f.pq.split('/')[0]
                        data.jd_f.zpq = data.jd_f.pq.split('/')[1]
                    }
                }
            }
            yq.fzxxList.forEach(fz=>{
                fz.ziduanList.forEach(ziduan=>{
                    ziduan.modelVal = data.jd_f[ziduan.zdywmc]
                })
            })
        }

        if(yq.sm.suoshu=='zhlist_xiugai'||yq.sm.suoshu=='zhlist'){
            let len = data.jd_f.zhlist.length
            if(len>1){
                for(let i =0;i<len-1;i++){
                    let yqobj = JSON.parse(JSON.stringify(yq.fzxxList[0]))
                    yq.fzxxList.push(yqobj)
                }
            }
            yq.fzxxList.forEach((fz,index)=>{
                let obj = data.jd_f.zhlist[index]
                fz.ziduanList.forEach(ziduan=>{
                    if(obj[ziduan.zdywmc]=='幢虚拟坐落'){
                        ziduan.modelVal = ''
                    }else{
                        ziduan.modelVal = obj[ziduan.zdywmc]
                    }
                   
                })
            })
        }
        if(yq.sm.suoshu=='jindu'){
            let number = 0
            let len = data.jd_f.zhlist.length
            if(len>1){
                let obj = {}
                    yq.fzxxList.forEach(fz=>{
                        if(fz.sm.suoshu=='zhlist'){
                            obj = JSON.parse(JSON.stringify(fz))
                        }
                })
                for(let i =0;i<len-1;i++){
                    let jinduobj = {}
                    jinduobj = JSON.parse(JSON.stringify(obj))
                    yq.fzxxList.unshift(jinduobj)
                }
            }
            yq.fzxxList.forEach((fz,index)=>{
                if(fz.sm.suoshu=='jd_f'){
                    fz.ziduanList.forEach(ziduan=>{
                        if(ziduan.zdzwmc=='申请勘察时间'){
                            ziduan.modelVal = data.jd_f.zhlist[0][ziduan.zdywmc]
                        }else{
                            data.jd_gr.forEach(item=>{
                               if(item.dwlb=='开发企业') {
                                    item.grxx.forEach(gr=>{
                                        if(gr.grlb=='勘察联系人'){
                                            ziduan.modelVal = gr[ziduan.zdywmc]
                                        }
                                    })
                               }
                            })
                       }
                    })
                }
                if(fz.sm.suoshu=='zhlist'){
                    fz.ziduanList.forEach(ziduan=>{
                        ziduan.modelVal = data.jd_f.zhlist[number][ziduan.zdywmc]
                    })
                    number= number+1
                    
                }
                
            })
        }
        if(yq.sm.suoshu=='jiagehuishang'){
            let number = 0
            let len = data.jd_f.zhlist.length
            if(len>1){
                let obj = {}
                    yq.fzxxList.forEach(fz=>{
                        if(fz.sm.suoshu=='zhlist'){
                            obj = JSON.parse(JSON.stringify(fz))
                        }
                })
                for(let i =0;i<len-1;i++){
                    let jinduobj = {}
                    jinduobj = JSON.parse(JSON.stringify(obj))
                    yq.fzxxList.splice(yq.fzxxList.length-1,0,jinduobj)
                }
            }
            yq.fzxxList.forEach(fz=>{
                if(fz.sm.suoshu=='zhlist'){
                    fz.ziduanList.forEach(ziduan=>{
                        ziduan.modelVal = data.jd_f.zhlist[number][ziduan.zdywmc]
                    })
                    number= number+1
                    
                }else{
                    fz.ziduanList.forEach(ziduan=>{
                        if(ziduan.zdzwmc=='是否为首次申报价格会商'){
                            ziduan.modelVal =  data.hd.sjly
                        }else{
                            ziduan.modelVal =  data.jd_f.zhlist[0][ziduan.zdywmc]
                        }
                        
                    })
                    if(fz.fzmc=='价格构成'){
                        let jiage = 0
                        fz.ziduanList.forEach(zd=>{
                            if(zd.zdzwmc!='开盘均价'){
                                if(isNaN(parseFloat(zd.modelVal))){
                                }else{
                                    jiage = parseFloat(zd.modelVal) + parseFloat(jiage)
                                }
                            }
                        })
                        fz.ziduanList.forEach(zd=>{
                            if(zd.zdzwmc=='开盘均价'){
                                zd.modelVal = jiage 
                            }
                        })
                        
                    }
                } 
            })
        }
   })
}

export let saveInfo = (data,listdata)=>{
    let adddailiren = true
    data.jd_gr.forEach(item=>{
        if(item.dwlb=='开发企业'){
            item.grxx.forEach(gr=>{
                if(gr.grlb=='勘察联系人'){
                    adddailiren = false
                }
            })
        }
    })
    if(adddailiren){
        data.jd_gr.forEach(item=>{
            if(item.dwlb=='开发企业'){
                item.grxx.push({
                    grlb:"勘察联系人",
                    js:'勘察联系人',
                    zjlb:"居民身份证"
                })
            }
        })
    }
    listdata.forEach(yq=>{
        if(yq.sm.suoshu=='jd_gr'){
            yq.fzxxList.forEach(fz=>{
                fz.ziduanList.forEach(ziduan=>{
                    data.jd_gr.forEach(kaifaqiye=>{
                        if(kaifaqiye.dwlb=='开发企业'){
                            if(ziduan.sm.grlb!=''&&ziduan.sm.grlb!=undefined){
                                kaifaqiye.grxx.forEach(item=>{
                                    if(item.grlb == ziduan.sm.grlb){
                                        item[ziduan.zdywmc] = ziduan.modelVal 
                                    }
                                })
                            }else{
                                kaifaqiye[ziduan.zdywmc] = ziduan.modelVal 
                            }
                        }
                    })
                })
            })
        }
        if(yq.sm.suoshu=='jd_f'){
           
            yq.fzxxList.forEach(fz=>{
                fz.ziduanList.forEach(ziduan=>{
                    if(ziduan.zdzwmc=='片区'){
                        data.jd_f.pq = ziduan.modelVal
                    }
                    if(ziduan.zdzwmc=='子片区'){
                        data.jd_f.pq =   data.jd_f.pq +'/'+ziduan.modelVal
                    }
                    data.jd_f[ziduan.zdywmc] = ziduan.modelVal 
                })
            })
       
        }
        //页面上面分组需要删除或新增的进行一个判断
        if(yq.sm.suoshu=='zhlist_xiugai'){
            data.jd_f.zhlist = []
            yq.fzxxList.forEach(fz=>{
                let obj = {}
                fz.ziduanList.forEach(zd=>{
                    obj[zd.zdywmc]=zd.modelVal
                })
                obj.hlist = []
                obj.hlist.push({zl:'房屋虚拟坐落',hdjdydm:'999999'})
                data.jd_f.zhlist.push(obj)
            })
        }
        if(yq.sm.suoshu=='zhlist'){
            
            yq.fzxxList.forEach((fz,index)=>{
                fz.ziduanList.forEach(zd=>{
                  
                    data.jd_f.zhlist[index][zd.zdywmc]=zd.modelVal
                })
                
            })
        }
        if(yq.sm.suoshu=='jiagehuishang'){
            let number = 0
            yq.fzxxList.forEach(fz=>{
                if(fz.sm.suoshu=='zhlist'){
                    fz.ziduanList.forEach(ziduan=>{
                        data.jd_f.zhlist[number][ziduan.zdywmc] = ziduan.modelVal
                    })
                    number =  number  + 1
                }else{
                    fz.ziduanList.forEach(ziduan=>{
                        data.jd_f.zhlist.forEach(zhuang=>{
                            if(ziduan.zdzwmc=='是否为首次申报价格会商'){
                                data.hd.sjly =   ziduan.modelVal
                            }else{
                                zhuang[ziduan.zdywmc] = ziduan.modelVal
                            }
                        })
                    })
                }
            })
        }
        if(yq.sm.suoshu=='jindu'){
            let number = 0
            yq.fzxxList.forEach(fz=>{
                if(fz.sm.suoshu=='jd_f'){
                    fz.ziduanList.forEach(ziduan=>{
                        if(ziduan.zdzwmc=='申请勘察时间'){
                            data.jd_f.zhlist.forEach(zh=>{
                                zh[ziduan.zdywmc] =  ziduan.modelVal
                            })
                        }else{
                            data.jd_gr.forEach(item=>{
                               if(item.dwlb=='开发企业') {
                                    item.grxx.forEach(gr=>{
                                        if(gr.grlb=='勘察联系人'){
                                            gr[ziduan.zdywmc] =  ziduan.modelVal
                                        }   
                                    })
                               }
                            })
                       }
                    })
                }
                if(fz.sm.suoshu=='zhlist'){
                    fz.ziduanList.forEach(ziduan=>{
                        data.jd_f.zhlist[number][ziduan.zdywmc] = ziduan.modelVal
                    })
                    number =  number  + 1
                }
                
            })
        }
        data.jd_f.zhlist.forEach(item=>{
            item.hlist[0].hdjdydm = data.jd_f.qx
        })
    })
}

export let dateObj ={
    alloweddate :val=>{
        let dateTime =  new Date();
        let dataValue = new Date(val)
          if(dateTime.getDay()==5){
                if((dataValue-dateTime)>259200000){
                    if(dataValue.getDay()==6||dataValue.getDay()==0){
                        return false
                    }else{
                        return true
                    }
                }
          }
          else if(dateTime.getDay()==6){
              if((dataValue-dateTime)>172800000){
                if(dataValue.getDay()==6||dataValue.getDay()==0){
                    return false
                }else{
                    return true
                }
              }
          }else{
            if((dataValue-dateTime)>86400000) {
              if(dataValue.getDay()==6||dataValue.getDay()==0){
                  return false
              }else{
                  return true
              }
            }
          }
    }
}

export function dataVa(date){
    let dateTime =  new Date();
        let dataValue = new Date(date)
          if(dateTime.getDay()==5){
                if((dataValue-dateTime)>259200000){
                    if(dataValue.getDay()==6||dataValue.getDay()==0){
                        return false
                    }else{
                        return true
                    }
                }
          }
          else if(dateTime.getDay()==6){
              if((dataValue-dateTime)>172800000){
                if(dataValue.getDay()==6||dataValue.getDay()==0){
                    return false
                }else{
                    return true
                }
              }
          }else{
            if((dataValue-dateTime)>86400000) {
              if(dataValue.getDay()==6||dataValue.getDay()==0){
                  return false
              }else{
                  return true
              }
            }
          }
} 



