import axios from "axios";
let http = axios.create();
http.interceptors.request.use(
    (config) => {
        config.headers["Content-Type"] = "text/plain;application/json";
        if (config.method === "post") {
            config.data = JSON.stringify(config.data);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
http.interceptors.response.use(
    async (response) => {
        let res = response.data;
        if (res.type == "success" || res.code == "0") {
            return Promise.resolve(res.data);
        } else {
            return Promise.reject(res.msg);
        }
    },
    (error) => Promise.reject(error)
);

const pollFn = async (functionName,intervalTime,overTime)=>{
			return new Promise((resolve,reject)=>{
				let count = 1;
				let timer = setInterval(async()=>{
					count++;
					await functionName().then(async (res)=>{
						if(intervalTime*count<=overTime){
							//判断能返回的时候返回 返回格式自定义
							if(true){
								clearInterval(timer);
								resolve(res);
							}
						}else{
							clearInterval(timer);
							reject({});
						}
					});
					//超时返回  返回格式自定义
					if(intervalTime*count>overTime){
						clearInterval(timer);
						reject({});
					}
				},intervalTime)
			});
		}
					
//登记系统关闭当前业务接口
function closeCurrent(sysIp) {
    http.post('http://218.206.157.218:8086/pad/closeCurrent', {
        sysIp: sysIp,
    }).then(res => {
        return res
    })
}
//登记系统发起人员信息展示接口
function sendUserMes(sysIp, name, jobNum, winNum, userPic) {
    http.post('http://218.206.157.218:8086/pad/sendUserMes', {
        sysIp: sysIp,
        name: name,
        jobNum: jobNum,
        winNum: winNum,
        userPic: userPic
    }).then(res => {
        return res
    })
}
//登记系统发起人证比对接口
function rzbdRequest(sysIp, serviceId, idCard) {
    http.post('http://218.206.157.218:8086/pad/rzbdRequest', {
        sysIp: sysIp,
        serviceId: serviceId,
        idCard: idCard,
    }).then(res => {
        return res
    })
}
//登记系统获取pad人证比对信息
function gainRzbdMes(serviceId, idCard) {
    http.post('http://218.206.157.218:8086/pad/gainRzbdMes', {
        serviceId: serviceId,
        idCard: idCard,
    }).then(res => {
        return res
    })
}
//登记系统发起评价功能接口(上传省厅接口版)
function pjscRequest(sysIp, ywbh, jdmc, blry, sqrxm, sqrlxfs, timeOut) {
    http.post('http://218.206.157.218:8086/pad/pjscRequest', {
        sysIp: sysIp,
        ywbh: ywbh,
        jdmc: jdmc,
        blry: blry,
        sqrxm: sqrxm,
        sqrlxfs: sqrlxfs,
        timeOut: timeOut,
    }).then(res => {
        return res
    })
}
//登记系统发起签名功能接口
function qmRequest(sysIp, serviceId, nameList) {
    http.post('http://218.206.157.218:8086/pad/qmRequest', {
        sysIp: sysIp,
        serviceId: serviceId,
        nameList: nameList,
    }).then(res => {
        return res
    })
}
//登记系统获取签名图片接口
function gainQmMes(serviceId) {
    http.post('http://218.206.157.218:8086/pad/gainQmMes', {
        serviceId: serviceId
    }).then(res => {
        return res
    })
}
//登记系统发起投屏功能接口
function tpRequest(sysIp, timeOut, title, screenProCount) {
    http.post('http://218.206.157.218:8086/pad/tpRequest', {
        sysIp: sysIp,
        timeOut: timeOut,
        title: title,
        screenProCount: screenProCount
    }).then(res => {
        return res
    })
}
//登记系统发起拍照功能接口
function pzRequest(sysIp, serviceId) {
    http.post('http://218.206.157.218:8086/pad/pzRequest', {
        sysIp: sysIp,
        serviceId: serviceId
    }).then(res => {
        return res
    })
}
//登记系统获取拍照图片接口
function gainPzMes(serviceId) {
    http.post('http://218.206.157.218:8086/pad/gainPzMes', {
        serviceId: serviceId
    }).then(res => {
        return res
    })
}
//登记系统发起读取身份证功能
function dqsfzRequest(sysIp, serviceId) {
    http.post('http://218.206.157.218:8086/pad/dqsfzRequest', {
        sysIp: sysIp,
        serviceId: serviceId
    }).then(res => {
        return res
    })
}
//登记系统获取身份证信息接口
function gainDqsfzMes(serviceId) {
    http.post('http://218.206.157.218:8086/pad/gainDqsfzMes', {
        serviceId: serviceId
    }).then(res => {
        return res
    })
}
//登记系统发起高拍仪接口
function gpyRequest(sysIp, serviceId) {
    http.post('http://218.206.157.218:8086/pad/gpyRequest', {
        sysIp: sysIp,
        serviceId: serviceId
    }).then(res => {
        return res
    })
}
//登记系统获取高拍仪拍照图片接口
function gainGpyMes(serviceId) {
    http.post('http://218.206.157.218:8086/pad/gainGpyMes', {
        serviceId: serviceId
    }).then(res => {
        return res
    })
}
//打开网址功能
function openUrl(sysIp, key) {
    http.post('http://218.206.157.218:8086/pad/openUrl', {
        sysIp: sysIp,
        key: key
    }).then(res => {
        return res
    })
}
export {
    sendUserMes, rzbdRequest, gainRzbdMes, pjscRequest, qmRequest, gainQmMes, tpRequest, closeCurrent, pzRequest, gainPzMes, dqsfzRequest, gainDqsfzMes, gpyRequest, gainGpyMes, openUrl
}