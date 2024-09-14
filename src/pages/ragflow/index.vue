<template>
	<div class="container-content">
		<!-- <div class="web-wrap" :style="{ bottom: search_bottom + 'px' }" v-if="web_search_delete_show">
			<div class="web-bottom">
				<div class="web-search" :style="{ width: sendshow ? '85%' : '100%' }">
                    <v-input placeholder="请输入您的问题..." v-model="searchValue" prepend-icon="mdi-search" style="background-color: #fff;height: 36px;"></v-input>
				</div>
				<div class="web-send" v-if="sendshow"><uni-icons type="paperplane-filled" @click="sendMessage" color="#2196f3" size="32"></uni-icons></div>
			</div>
		</div> -->
		<!-- <div class="web-delete-history" v-if="web_select.length > 2&&web_search_delete_show">
			<button  type="warn" style="height: 36px;text-align: center;line-height: 36px;" @click="clearHistory">清空聊天界面</button>
		</div> -->
        <template v-if="false&&quesitionarr">
            <!-- <v-chip-group selected-class="text-primary" mandatory>
                <v-chip v-for="(item,index) in quesitionObj" :key="index">{{item}}</v-chip>
            </v-chip-group> -->
              <v-sheet
                class="mx-auto"
                rounded="xl"
            >
                <div class="pa-4">
                    <v-chip-group
                        selected-class="text-primary"
                        column
                    >
                        <v-chip v-for="(item,index) in quesitionObj" :key="index" @click="queFn(item)">{{item}}</v-chip>
                    </v-chip-group>
                </div>
            </v-sheet>

                  <!-- <div v-for="(item,index) in quesitionObj" :key="index" style="width:100%;height:auto">
                {{item}}
            </div> -->
        </template>
		<template v-if="false&&web_select.length > 0">
			<div
				class="web-quesition-answer"
				:style="{ 'margin-bottom': index + 1 == web_select.length ? question_answer_bottom + 'px' : '8px' }"
				v-for="(item, index) in web_select"
				:key="index"
			>
				<div class="web-quesition" v-if="item.question">
					<div class="web-quesition-content">
						<span class="web-text-content">{{ item.question }}</span>
					</div>
					<div class="web-quesition-icon">
                        <img src="../../assets/avtar.png"  style="width: 32px;height: 32px;">
                     </div>
				</div>
				<div class="web-answer" :id="'item-' + index">
					<div class="web-answer-icon">
                        <img src="../../assets/robot.png" style="width: 32px;height: 32px;">
                    </div>
					<div class="web-answer-content">
						<span class="web-text-content">{{ item.answer }}</span>
					</div>
				</div>
			</div>
		</template>
		<div class="info-content">
			<div v-if="web_select.length > 0"  style="margin-top: 100px;margin-left: 20px;margin-right: 20px;">
				<v-card
					class="mx-auto"
					max-width="600"
				>
			    <v-card-title>
				<span class="text-h6 font-weight-bold">{{ywdy.ywxl[0].hdzsmc}}</span>
				</v-card-title>
				<v-card-text class="text-h5 ">
					<span class='font-class' v-html="text"></span>
				</v-card-text>
			</v-card>
			</div>
		</div>
	</div>
</template>
<script setup>
  const tags = [
    'Work',
    'Home Improvement',
    'Vacation',
    'Food',
    'Drawers',
    'Shopping',
    'Art',
    'Tech',
    'Creative Writing',
  ]
</script>
<script>
export default {
	data() {
		return {
			socket: null,
			reconnectInterval: 3000,
			maxReconnectAttempts: 5,
			reconnectAttempts: 0,
			textareaHeight: 100, // 初始文本框高度
			//搜索内容
			searchValue: '',
			web_select: [],
			//当前点击次数
			clickIndex: 0,
			sendshow: false,
			//
			search_bottom: 0,
			//
			question_answer_bottom: 56,
			//
			web_search_delete_show: true,
            grInfo:JSON.parse(localStorage.getItem('_userinfo')),
            ragflowId:'',
            quesitionarr:false,
            quesitionObj:[],
			tags: [
				'Work',
				'Home Improvement',
				'Vacation',
				'Food',
				'Drawers',
				'Shopping',
				'Art',
				'Tech',
				'Creative Writing',
			],
			text:''
		};
	},
	watch: {
		searchValue(nval, oval) {
			if (nval) {
				this.sendshow = true;
				this.deleteshow = false;
			} else {
				this.sendshow = false;
			}
		}
	},
	async created() {
		this.ywdy = await this.$api.getYwdy({ ywmcxh: this.$route.query.quesition})
		// this.setupWebSocket();
        if(localStorage.getItem('ragflowid')){
            this.ragflowId=localStorage.getItem('ragflowid')
            let quesition= this.ywdy.ywxl[0].llywmc + '-' + this.ywdy.ywxl[0].hdmc + '-' + this.ywdy.ywxl[0].hdzsmc
            let quearr=this.$route.query.quearr
            console.log(quearr,quesition)
            if(quearr=='false'){
                this.$http.post('/adiAllPost/ragflow_getanswer',{
                    id:this.ragflowId,
                    question:quesition
                }).then(res1=>{
                    console.log(res1)
                    this.web_select.push({
                        question:res1.adi_trackValue,
                        answer:res1.answer
                    })
                    if (this.web_select.length > 2) {
                        this.search_bottom = 46;
                        this.question_answer_bottom = 96;
                    }
					this.text =  this.web_select[0].answer.replace(/\n/g, '<br>')
                })
            }else{
                this.quesitionarr=true
                this.quesitionObj=quesition
            }
        }else{
            this.$http.post(`/adiAllPost/ragflow_new_conversation`,{
                lxdh:this.grInfo.lxdh
            }).then(res=>{
                console.log(res)
                if(res.id){
                    this.ragflowId=res.id
                    localStorage.setItem('ragflowid',this.ragflowId)
                    this.web_select.push({
                        question:'',
                        answer:res.message[0].content
                    })
                    let quesition= this.ywdy.ywxl[0].llywmc + '-' + this.ywdy.ywxl[0].hdmc + '-' + this.ywdy.ywxl[0].hdzsmc
                    let quearr=this.$route.query.quearr
                    console.log(quearr,quesition)
					this.text =  this.web_select[0].answer.replace(/\n/g, '<br>')
                    if(quearr=='false'){
                        this.$http.post('/adiAllPost/ragflow_getanswer',{
                            id:this.ragflowId,
                            question:quesition
                        }).then(res1=>{
                            console.log(res1)
                            this.web_select.push({
                                question:res1.adi_trackValue,
                                answer:res1.answer
                            })
                            if (this.web_select.length > 2) {
                                this.search_bottom = 46;
                                this.question_answer_bottom = 96;
                            }
							this.text =  this.web_select[0].answer.replace(/\n/g, '<br>')
                        })
                    }else{
                        this.quesitionarr=true
                        this.quesitionObj=quesition
                    }
                }
            })
        }
	},
	beforeDestroy() {
		// this.socket.close();
	},
	methods: {
        queFn(quesition){
            this.$http.post('/adiAllPost/ragflow_getanswer',{
                id:this.ragflowId,
                question:quesition
            }).then(res1=>{
                console.log(res1)
                this.web_select.push({
                    question:res1.adi_trackValue,
                    answer:res1.answer
                })
                if (this.web_select.length > 2) {
                    this.search_bottom = 46;
                    this.question_answer_bottom = 96;
                }
            })
        },
		search(res) {
			console.log(res.value)
		},
		setupWebSocket() {
			this.socket = uni.connectSocket({
				url: this.$fww.envExist() != '正式' ? 'wss://www.fangwinwin.com.cn:30999/chatapi/v1/stream' : 'wss://www.fangwinwin.com.cn/chatapi/v1/stream', // 将此处替换为你的 WebSocket 服务器地址
				header: {
					'content-type': 'application/json'
				},
				success: res => {
					console.log(715, res);
				},
				fail: err => {
					console.log(716, err);
				}
			});

			this.socket.onOpen(() => {
				console.log('WebSocket 已连接');
				this.reconnectAttempts = 0;
			});

			this.socket.onMessage(res => {
				// console.log('收到服务器消息: ' + res.data);
				uni.hideLoading();
				const unicodeString = JSON.parse(res.data);
				if (unicodeString.text) {
					//
					this.web_search_delete_show=false
					// 转换为汉字
					var hanzi = unicodeString.text.replace(/\\u([\d\w]{4})/gi, (match, code) => {
						return String.fromCharCode(parseInt(code, 16));
					});
					//添加答案到变量answer中
					this.web_select[this.clickIndex - 1].answer = hanzi;
					if (this.web_select.length > 2) {
						this.search_bottom = 46;
						this.question_answer_bottom = 96;
					}
					this.$nextTick(() => {
						const lastIndex = this.web_select.length - 1;
						const query = uni.createSelectorQuery();
						query.select('#item-' + lastIndex).boundingClientRect();
						query.selectViewport().scrollOffset();
						query.exec(res => {
							const targetY = res[0].bottom + res[1].scrollTop;
							uni.pageScrollTo({
								scrollTop: targetY,
								duration: 200
							});
						});
					});
					this.$forceUpdate();
				}
				if (unicodeString.event == 'stream_end') {
					//websocket消息完善标识
					this.http
						.post('/chat/save/mesg', {
							request: this.web_select[this.clickIndex - 1].question,
							answer: this.web_select[this.clickIndex - 1].answer
						})
						.then(res1 => {
							this.web_search_delete_show=true
						});
				}
			});

			this.socket.onClose(() => {
				console.log('WebSocket 已关闭');
				this.reconnect();
			});

			this.socket.onError(error => {
				console.log('WebSocket 发生错误: ', error);
				this.socket.close();
			});
		},
		reconnect() {
			if (this.reconnectAttempts < this.maxReconnectAttempts) {
				this.reconnectAttempts += 1;
				console.log(`尝试重连，第 ${this.reconnectAttempts} 次`);
				setTimeout(() => {
					this.setupWebSocket();
				}, this.reconnectInterval);
			} else {
				// console.log('达到最大重连次数，放弃重连');
				uni.showToast({
					title: 'websocket异常,请刷新界面!',
					icon: 'none',
					duration: 1500
				});
			}
		},
		sendMessage() {
			if (this.searchValue) {
				let history = [];
				if (this.web_select.length > 0) {
					this.web_select.forEach(v => {
						history.push([v.question, v.answer]);
					});
				}
				const message = { prompt: this.searchValue, token: uni.getStorageSync('uni-id-pages-userInfo').token, history: history };
				console.log(412, message);
				//添加问题到变量web_select中
				this.web_select.push({
					question: this.searchValue,
					answer: ''
				});
				this.searchValue = '';
				this.clickIndex++;
				uni.showLoading({
					title: '加载中'
				});
				this.socket.send({
					data: JSON.stringify(message)
				});
			} else {
				uni.showToast({
					title: '请输入!',
					icon: 'none',
					duration: 1500
				});
			}
		},
		clearHistory() {
			this.web_select = [];
			this.clickIndex = 0;
			this.searchValue = '';
			this.search_bottom = 0;
			this.sendshow = false;
			this.web_search_delete_show=true
			this.$forceUpdate();
		}
	}
};
</script>
<style lang="scss" scoped>
.container-content {
	background-color: #eeeeee;
	min-height: 100vh;
    width:100vw;
	.web-delete-history {
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 99;
		width: 100%;
		padding: 0 10px 10px 10px;
	}
	.web-wrap {
		position: fixed;
		// bottom: 0;
		left: 0;
		z-index: 99;
		width: 100%;
		.web-bottom {
			width: 100%;
			display: flex;
			flex-wrap: nowrap;
			flex-direction: row;
			align-items: center;
			.web-search {
				// width: 85%;
				height: 56px;
				background-color: #eeeeee;
				//
				padding: 10px;
			}
			.web-send {
				width: 15%;
				display: flex;
				align-items: center;
			}
		}
	}
	.web-clear {
		color: #ffffff;
		width: 48px;
		height: 48px;
		font-size: 12px;
		border-radius: 30px;
		background-color: #e64340;
		font-weight: 600;
		text-align: center;
		line-height: 48px;
		position: fixed;
		top: 60px;
		right: 80px;
		z-index: 99;
	}
	.web-btn {
		color: #ffffff;
		width: 48px;
		height: 48px;
		font-size: 16px;
		border-radius: 30px;
		background-color: #1aad19;
		font-weight: 600;
		text-align: center;
		line-height: 48px;
		position: fixed;
		top: 60px;
		right: 20px;
		z-index: 99;
	}
	.web-quesition-answer {
		padding-top: 16px;
		// margin-bottom: 56px;
        width:100%;
		.web-quesition {
			display: flex;
			flex-direction: row;
			flex-wrap: nowrap;
			justify-content: flex-end;
			.web-quesition-icon {
				width: 15%;
                max-width: 50px;
				display: flex;
				align-items: center;
                justify-content: center;
			}
			.web-quesition-content {
				// width: 84%;
				max-width: 84%;
				margin-right: 1%;
				// text-align: end;
				color: #ffffff;
				padding: 10px;
				background-color: #2196f3;
				border-radius: 5px;
				.web-text-content {
					display: block;
				}
			}
		}
		.web-answer {
			display: flex;
			flex-direction: row;
			flex-wrap: nowrap;
			margin-top: 8px;
			.web-answer-icon {
				width: 15%;
                max-width: 50px;
				display: flex;
				align-items: center;
                justify-content: center;
			}
			.web-answer-content {
				max-width: 84%;
				padding: 10px;
				background-color: #ffffff;
				border-radius: 5px;
				.web-text-content {
					display: block;
				}
				.web-text {
					// width: 100%;
					// // min-height: 100px;
					// padding: 10px;
					// font-size: 16px;
					// line-height: 1.5;
					// border-radius: 5px;
					// outline: none;
					// resize: none;
					// box-sizing: border-box;
					// background-color: #ffffff;
                    display: block;
				}
			}
		}
	}
}
.info-content{
	max-width: 1000px;
	height: 100vh;
	overflow: hidden;

	margin-left: auto;
	margin-right: auto;
}
.font-class{
	text-indent: 2em;
	font-size: 14px;
}
</style>
