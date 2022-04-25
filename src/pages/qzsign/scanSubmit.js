import Vue from 'vue';
export default async function scanSubmit(ywbh,callback){
		let qianziywbh = ywbh
		let shifoubaocun = await Vue.prototype.$http.post( '/jgdzqz/hqywqzzt', {
			ywbh: qianziywbh
		} )
		let shifouqianziqianzhang = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-queryUseSign', {
			ywbh: qianziywbh
		} )
		if ( !( shifoubaocun.ywsfxyqz && shifoubaocun.ywsfyjqz ) ) {
			if(callback){
                callback()
            }
		} else if ( shifouqianziqianzhang.sfbz == '否' ) {
			if(callback){
                callback()
            }
		} else {
			await Vue.prototype.$api.queryhtpage( {
				ywbh: qianziywbh
			} )
			//需要签章的文件注入签章列表
			//await Vue.prototype.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:qianziywbh,ywsfxyqz:'是'})
			//查询是否有签章文件
			let qianzhang = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-getSignTask', {
				ywbh: qianziywbh
			} )
			let qianzhangdata = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-allSealkeyStatus', {
				ywbh: qianziywbh
			} )
			if ( qianzhang.isExist && qianzhangdata.type == 'fail' ) {
				//判断是否签章成果
				if ( qianzhang.signData.isFinish ) {
					//如果签章成果下载签章文件
					await Vue.prototype.$http.post( '/jgdzqz/tldzqzxz', {
						ywbh: qianziywbh
					}, {
						bitload: false
					} )

					//更新企业key的状态
					await Vue.prototype.$http.post( '/jgdzqz/update/data', {
						ywbh: qianziywbh
					} )
				}
			}

			let rest = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-allSealkeyStatus', {
				ywbh: qianziywbh
			} )
			if ( rest.type == 'fail' ) {
				Vue.prototype.$confirm( rest.message, [ {
					text: '知道了'
				} ] );
				return false
			} else {
				//上传需要电子签字的文件
				let res = await Vue.prototype.$http.post( '/adiAllPost/dsj-dzyq-scqzwj', {
					ywbh: qianziywbh,
					signusertype: 1
				} )
				await Vue.prototype.$http.post( '/jgdzqz/tlbcdzqzflowid', {
					ywbh: qianziywbh,
					flowId: res.flowId
				} )
				if ( res.isJumpOther ) {
					//在需要第三方签字的情况下  先判断是否签字完成  
					if ( res.isFinish ) {
						Vue.prototype.$loading.show( )
						await Vue.prototype.$http.post( '/jgdzqz/tldzqzxz', {
							ywbh: qianziywbh
						}, {
							bitload: false
						} )
						Vue.prototype.$loading.show( )
						//签字已经完成
						if(callback){
                            callback()
                        }
					} else {
						let shareConfig = {
							config1: `前往签字确认页面:`,
							config2: '有待签署的文件',
							config11: '业务编号:',
							config22: qianziywbh,
							config3: `请所有相关参与人员扫码签字`
						}
						Vue.prototype.$bit.shareCodeFn( shareConfig, '/qianziiframe', `ywbh=${qianziywbh}&signusertype=1`, false )
						return false
					}
				} else {
					Vue.prototype.$loading.show( )
					await Vue.prototype.$http.post( '/jgdzqz/tldzqzxz', {
						ywbh: qianziywbh
					}, {
						bitload: false
					} )
					Vue.prototype.$loading.show( )

					//不需要第三方签字的情况
					if(callback){
                        callback()
                    }
				}
			}
		}
	
}