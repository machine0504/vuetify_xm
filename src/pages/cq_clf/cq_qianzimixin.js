export default{
    data(){
        return {
            qianZhangObj:{},
            QianZiZhuangTai:{
                status:''
            },
            qzIsBegin:{},
            //电子签章签字的判断
            needscan:this.$bit.isScanBegin(),
            qianziobj:{},
        }
    },
    methods:{
        async newQianZiZhang(callback){
			let qianzhang =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
			let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(qianzhang.isExist&&qianzhangdata.type=='fail'){
				if(qianzhang.signData.isFinish){ 
				await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
				await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
				}
			}
			this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(this.qianZhangObj.status=='2'){
				let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
                                       this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
                if(resArr[0].isExist&&resArr[1].type=='fail'){
                    if(resArr[0].signData.isFinish){ 
                        await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                        await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
                    }
                }
                this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
			}
			if(callback){
			    callback()
			}
		},
        //创建一个新的签章
        async newQianZhang(){
            await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
            await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
            await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh}).then(res=>{
                this.$loading.show()
                if(res.type=='fail'){
                    this.$loading.hide()
                    this.$confirm(res.message, [{ text: '知道了' ,onPress:()=>{this.$router.replace('/index');}},]);
                }
            })
        },
        //开始一个新的签字任务
		async BeginnewQianZi(callback){
               this.$loading.show()
                await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
                this.$loading.show()
                await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
                this.$loading.show()
                this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
                this.$loading.show()
                await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
                this.$loading.show()
                await this.$http.post('/jgdzqz/saveGrKey',{ywbh:this.$route.query.ywbh})
                this.$loading.show()
                this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
                if(callback){
                    callback()
                }
        },
        //判断签字是否完成
		async newQianZi(callback){
            let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
                                       this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
            if(resArr[0].isExist&&resArr[1].type=='fail'){
                if(resArr[0].signData.isFinish){ 
                    await Promise.all([
                        this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false}),
                        this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
                    ])
                }
            }
            this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
            if(callback){
                callback()
            }   
        },
        //先签字后签章的流程
        async QianZiQianZhang(callback){
            let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}),
                                       this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})])
            if(resArr[0].isExist&&resArr[1].type=='fail'){
                if(resArr[0].signData.isFinish){ 
                    await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                    await this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:this.$route.query.ywbh})
                }
            }
			this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
            if(this.QianZiZhuangTai.status=='2'){
				let qianzhang =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
                let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
                if(qianzhang.isExist&&qianzhangdata.type=='fail'){
                    if(qianzhang.signData.isFinish){ 
                    await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                    await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
                    }
                }
                this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			}
            if(callback){
                callback()
            }
        }
    },
}