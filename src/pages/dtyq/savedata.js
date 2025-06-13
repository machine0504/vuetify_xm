

import Vue from 'vue'
import zd from '../../store/modules/ctt-yw/zd'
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
            if(kfqyInfo.fddbr==null||kfqyInfo.fddbr==undefined){
                Vue.prototype.$loading.hide()
                Vue.prototype.$confirm('申请企业下无法定代表人相关信息',[
                    {
                    text:'知道了',
                    onPress:async ()=>{}
                    }
                ])
                return false
            }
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

                data.jd_f = {
                    // qlxz:'20211214报错修改',
                    // qllx:'20211214报错修改'
                }
                data.jd_f.zl = ''
                data.jd_f.zhlist = []
                data.jd_f.zhlist.push({
                    zl:'幢虚拟坐落',
                    zhdjdydm:'',
                    wylx:null
                })
                data.jd_f.zhlist[0].hlist= []
                data.jd_f.zhlist[0].hlist.push({zl:'房屋虚拟坐落',hdjdydm:''})
                resolve(data)
            })
        });	
    })
}

export let queryInfo =(data,listdata)=>{
     //土地成本自动从楼面单价取值
     if(data.jd_f!=null){
        data.jd_f.zhlist[0].tdcb = data.jd_f.lmdj
     }
     
    //  listdata.forEach(yq =>{
    //     yq.fzxxList.forEach(fz=>{
    //         fz.ziduanList.forEach(ziduan=>{
    //             console.log(ziduan.zdzwmc)
    //         })
    //     })
    //  })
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
                    if(ziduan.zdywmc=='zddjdydm'){
                        console.log(data.jd_f[ziduan.zdywmc])
                        try{
                            ziduan.modelVal = data.jd_f[ziduan.zdywmc].substring(0,19)
                        }catch{
                            ziduan.modelVal =  data.jd_f[ziduan.zdywmc]
                        }
                      
                    }else{
                        ziduan.modelVal = data.jd_f[ziduan.zdywmc]
                    }
                    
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
                fz.zhdjdydm = obj.zhdjdydm
                fz.ziduanList.forEach(ziduan=>{
                    if(obj[ziduan.zdywmc]=='幢虚拟坐落'){
                        ziduan.modelVal = ''
                    }else if(ziduan.zdywmc=='jzwjbyt'){
                        if(obj[ziduan.zdywmc]==''||obj[ziduan.zdywmc]==null){

                        }else if(ziduan.xslx=='input'){
                            ziduan.modelVal = obj[ziduan.zdywmc]
                        }
                        else{
                            try{
                                let cqfwyt = JSON.parse(localStorage.getItem('tempSelectList')).cqfwghyt
                                cqfwyt = cqfwyt.map(item=>{return item.dickey })
                                if(cqfwyt.indexOf(obj[ziduan.zdywmc])>=0){
                                    ziduan.modelVal = [obj[ziduan.zdywmc]]
                                }else{
                                    let arr = obj[ziduan.zdywmc].split(',')
                                    let shifouzidian = true
                                    arr.forEach(item=>{
                                        if(cqfwyt.indexOf(item)<0){
                                            shifouzidian = false
                                        }
                                    })
                                    if(shifouzidian){
                                        ziduan.modelVal =  arr
                                    }else{
                                        ziduan.xslx = 'input'
                                        ziduan.modelVal = obj[ziduan.zdywmc]
                                    }
                                }
                            
                            }catch(e){
                                console.log(e)
                                ziduan.xslx = 'input'
                                ziduan.modelVal = obj[ziduan.zdywmc]
                            }
                        }
                        
                    }
                    else{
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
                        if(ziduan.zdzwmc=='已建地上层数'||ziduan.zdzwmc=='已建地下层数'){
                            if(data.jd_f.zhlist[number].zh1bhjl){
                                ziduan.modelVal =  data.jd_f.zhlist[number].zh1bhjl[ziduan.zdywmc]
                            }else{
                                ziduan.modelVal = ''
                            }
                        }else{
                            ziduan.modelVal = data.jd_f.zhlist[number][ziduan.zdywmc]
                        }
                        
                    })
                    fz.zhdjdydm = data.jd_f.zhlist[number].zhdjdydm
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
                    fz.zhdjdydm = data.jd_f.zhlist[number].zhdjdydm
                    number= number+1
                }else{
                   
                    if(fz.fzmc=='价格构成'){
                        let jiage = 0
                        fz.ziduanList.forEach(zd=>{
                            zd.modelVal = data.jd_f.zhlist[0][zd.zdywmc]
                            if(zd.zdzwmc!='开盘均价'){
                                if(isNaN(parseFloat(zd.modelVal))){
                                }else{
                                    jiage = parseFloat(zd.modelVal) + parseFloat(jiage)
                                }
                            }
                        })
                        fz.ziduanList.forEach(zd=>{
                            if(zd.zdzwmc=='开盘均价'){
                                zd.modelVal = parseInt(jiage)  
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
                    else if(ziduan.zdzwmc=='子片区'){
                        data.jd_f.pq =   data.jd_f.pq +'/'+ziduan.modelVal
                    }
                    else if(ziduan.zdywmc=='zddjdydm'){

                    }else{
                        data.jd_f[ziduan.zdywmc] = ziduan.modelVal
                    }
                     
                })
            })
       
        }
        //页面上面分组需要删除或新增的进行一个判断
        if(yq.sm.suoshu=='zhlist_xiugai'){
            let zhdjdydmArr = []
            yq.fzxxList.forEach(fz=>{
                if(fz.zhdjdydm!=''&&fz.zhdjdydm!=undefined&&fz.zhdjdydm!=null){
                    zhdjdydmArr.push(fz.zhdjdydm)
                }
            })
            data.jd_f.zhlist = data.jd_f.zhlist.filter(file=>{
                return zhdjdydmArr.indexOf(file.zhdjdydm)>=0
            })
            yq.fzxxList.forEach((fz)=>{
                if( zhdjdydmArr.indexOf(fz.zhdjdydm)>=0){
                    data.jd_f.zhlist.forEach(zh=>{
                        if(zh.zhdjdydm==fz.zhdjdydm){
                            fz.ziduanList.forEach(zd=>{
                                if(zd.zdywmc=='jzwjbyt'){
                                    if(zd.modelVal&&zd.modelVal!=''&&zd.modelVal.length>0&&Array.isArray(zd.modelVal)){
                                        zh[zd.zdywmc] = ''
                                        zd.modelVal.forEach(value=>{
                                            if(zh[zd.zdywmc]==''){
                                                zh[zd.zdywmc]  = value
                                            }else{
                                                zh[zd.zdywmc] =  zh[zd.zdywmc] + ','+ value
                                            } 
                                           
                                        })
                                    }else{
                                        zh[zd.zdywmc]=zd.modelVal
                                    }
                                }else{
                                    zh[zd.zdywmc]=zd.modelVal
                                }
                            })
                        }
                    })
                }else{
                    let addzh = {
                        zl:'幢虚拟坐落',
                        zhdjdydm:'',
                        hlist:[{zl:'房屋虚拟坐落',hdjdydm:''}]
                    }
                    fz.ziduanList.forEach(zd=>{
                        if(zd.zdywmc=='jzwjbyt'){
                            if(zd.modelVal&&zd.modelVal!=''&&zd.modelVal.length>0&&Array.isArray(zd.modelVal)){
                                addzh[zd.zdywmc] = ''
                                zd.modelVal.forEach(value=>{
                                    if(addzh[zd.zdywmc]==''){
                                        addzh[zd.zdywmc]  = value
                                    }else{
                                        addzh[zd.zdywmc] =  addzh[zd.zdywmc] + ','+ value
                                    } 
                                   
                                })
                            }else{
                                addzh[zd.zdywmc]=zd.modelVal
                            }
                        }else{
                            addzh[zd.zdywmc]=zd.modelVal
                        }
                    })
                    data.jd_f.zhlist.push(addzh)
                }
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
            
            yq.fzxxList.forEach(fz=>{
                if(fz.sm.suoshu=='zhlist'){
                    fz.ziduanList.forEach(ziduan=>{
                        data.jd_f.zhlist.forEach(zh=>{
                            if(zh.zhdjdydm==fz.zhdjdydm){
                                zh[ziduan.zdywmc] = ziduan.modelVal
                            }
                        })
                    })
                }else{
                    fz.ziduanList.forEach(ziduan=>{
                        data.jd_f.zhlist.forEach(zhuang=>{
                            zhuang[ziduan.zdywmc] = ziduan.modelVal
                        })
                    })
                }
            })
        }
        if(yq.sm.suoshu=='jindu'){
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
                        data.jd_f.zhlist.forEach(zh=>{
                            if(zh.zhdjdydm==fz.zhdjdydm){
                                if(ziduan.zdzwmc=='已建地上层数'||ziduan.zdzwmc=='已建地下层数'){
                                    if(zh.zh1bhjl){
                                        zh.zh1bhjl[ziduan.zdywmc] =  ziduan.modelVal
                                    }else{
                                        zh.zh1bhjl = {
                                            ywbh:data.ywbh,
                                            zxh:zh.zxh,
                                        }
                                        zh.zh1bhjl[ziduan.zdywmc] = ziduan.modelVal
                                    }
                                }else{
                                    zh[ziduan.zdywmc] = ziduan.modelVal
                                }
                            }
                        })
                    })
                }
                
            })
        }
        
    })

    //权力当中去除当中登记单元代码
    try{
        data.jd_ql.syq.forEach(syq=>{
            syq.djdydm = null
            syq.hdjdydm = null
        })
    }catch{

    }
    
    //2022年06月21 保证项目不重复
    data.jd_f.tdcrhth= data.jd_f.tdhtgphtbh 
}

//校验间隔工作方法需每年导入一次 国家放假补假安排
const fangjia = [  '2022-01-01','2022-01-02','2022-01-03','2022-01-31',
                   '2022-02-01','2022-02-02','2022-02-03','2022-02-04','2022-02-05','2022-02-06',
                   '2022-04-03','2022-04-04','2022-04-05','2022-04-30', 
                   '2022-05-01','2022-05-02','2022-05-03','2022-05-04',
                   '2022-06-03','2022-05-04','2022-05-05',
                   '2022-09-10','2022-09-11','2022-09-12',
                   '2022-10-01','2022-10-02','2022-10-03','2022-10-04','2022-10-05','2022-10-06','2022-10-07',
                   '2022-12-31',
                   '2023-01-01','2023-01-02','2023-01-21','2023-01-22','2023-01-23','2023-01-24','2023-01-25','2023-01-26','2023-01-27',
                   '2023-04-05', '2023-04-29','2023-04-30',
                   '2023-05-01','2023-05-02','2023-05-03',
                   '2023-06-22','2023-06-23','2023-06-24',
                   '2023-09-29','2023-09-30',
                   '2023-10-01','2023-10-02','2023-10-03','2023-10-04','2023-10-05','2023-10-06',
                   '2024-02-10','2024-02-11','2024-02-12','2024-02-13','2024-02-14','2024-02-15','2024-02-16','2024-02-17',
                   '2024-04-04','2024-04-05','2024-04-06',
                   '2024-06-08','2024-06-09','2024-06-10',
                   '2024-09-15','2024-09-16','2024-09-17',
                   '2024-10-01','2024-10-02','2024-10-03','2024-10-04','2024-10-05','2024-10-06','2024-10-07',
                   '2025-10-01','2025-10-02','2025-10-03','2025-10-04','2025-10-05','2025-10-06','2025-10-07','2025-10-08',
                   '2026-01-01','2026-01-02','2026-01-03',
                   '2026-02-15','2026-02-16','2026-02-17','2026-02-18','2026-02-19','2026-02-20','2026-02-21','2026-02-22',
                   '2026-04-04','2026-04-05','2026-04-06',
                   '2026-05-01','2026-05-02','2026-05-03','2026-05-04','2026-05-05',
                   '2026-06-19','2026-06-20','2026-06-21',
                   '2026-09-25','2026-09-26',
                   '2026-10-01','2026-10-02','2026-10-03','2026-10-04','2026-10-05','2026-10-06','2026-10-07',
]
const bujia  = [   '2022-01-29','2022-01-30',
                   '2022-04-02','2022-04-24',
                   '2022-05-07',
                   '2022-10-08','2022-10-09',
                   '2023-01-28','2023-01-29',
                   '2023-05-06',
                   '2023-06-25',
                   '2023-10-07','2023-10-08',
                   '2024-02-04','2024-02-18',
                   '2024-04-07','2024-04-28',
                   '2024-05-11',
                   '2024-09-14','2024-09-29',
                   '2024-10-12',
                   '2025-09-28','2025-10-11',
                   '2026-01-04',
                   '2026-02-14',
                   '2026-04-27',
                   '2026-09-27',
                   '2026-10-10',
] 
//获取当前日期的方法
function newDe(dateobj){
    let date = null
    if(dateobj){
        date  = dateobj
    }else{
        date  = new Date()
    }
   
    let year = date.getFullYear()
    let month  = date.getMonth()
    let dateNow = date.getDate()
    month =  month  + 1
    if(month<=9){
        month =  '0' +  month 
    }
    if(dateNow<=9){
        dateNow = '0' + dateNow
    }
    let ri = year + '-' + month + '-' + dateNow
    return ri
}

export let dateObj ={
    alloweddate :date=>{
         //当前的日期
        let nowDate =  newDe()
        let newdate = new Date(nowDate)
        //验证的日期
        let valDa = new Date(date)
        //先判断是否为补假日期  如果不是补假日期就判断是否为周六周天或者节假日
        if(bujia.indexOf(newDe(valDa))<0){
            if(valDa.getDay()==6||valDa.getDay()==0||fangjia.indexOf(newDe(valDa))>=0){
                return false
            }
        }
        //两个日期之间至少要先间隔一个自然日
        let riqicha = valDa - newdate 
        let gongzuori = 0
        if(riqicha>86400000){
            //再根据两个日期之间每一个日期去判断
            for(let i = 1;i<riqicha/86400000;i++){
                let riqi = new Date(nowDate)
                riqi.setDate(riqi.getDate()+i);
                //如果两个日期之间存在一个补假的工作日  则判断可以选择
                if(bujia.indexOf(newDe(riqi))>=0){
                    gongzuori = gongzuori + 1
                    break
                //如果两个日期之间存在一个日期 不是周六周天以及放假日期
                }else if(riqi.getDay()!=6&&riqi.getDay()!=0&&fangjia.indexOf(newDe(riqi))<0){
                    gongzuori = gongzuori + 1
                    break
                }
            }
            if(gongzuori>=1){
                return true
            }else{
                return false
            }
        }else{
            return false
        }
    }
}

export function dataVa(date){
    
    //当前的日期
    let nowDate =  newDe()
    let newdate = new Date(nowDate)
    
    //验证的日期
    let valDa = new Date(date)
    //先判断是否为补假日期  如果不是补假日期就判断是否为周六周天或者节假日
    if(bujia.indexOf(newDe(valDa))<0){
        if(valDa.getDay()==6||valDa.getDay()==0||fangjia.indexOf(newDe(valDa))>=0){
            return false
        }
    }
    //两个日期之间至少要先间隔一个自然日
    let riqicha = valDa - newdate 
    let gongzuori = 0
    if(riqicha>86400000){
        //再根据两个日期之间每一个日期去判断
        for(let i = 1;i<riqicha/86400000;i++){
            let riqi = new Date(nowDate)
            riqi.setDate(riqi.getDate()+i);
            //如果两个日期之间存在一个补假的工作日  则判断可以选择
            if(bujia.indexOf(newDe(riqi))>=0){
                gongzuori = gongzuori + 1
                break
            //如果两个日期之间存在一个日期 不是周六周天以及放假日期
            }else if(riqi.getDay()!=6&&riqi.getDay()!=0&&fangjia.indexOf(newDe(riqi))<0){
                gongzuori = gongzuori + 1
                break
            }
        }
        if(gongzuori>=1){
            return true
        }else{
            return false
        }
    }else{
        return false
    }
}


