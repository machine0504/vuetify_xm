<template>
    <div class="notice-container" :style="{'width':$bit.deviceType != 'PC'?'140px':'auto'}">
    	<div class="notice-div">
				<div class="notice-content"  ref="noticeContent">
					<div class="notice-scroll"  ref="noticeScroll" :style="{'transform':'translateX('+leftP+'px)'}">
						<div class="notice-item aaa" ref="noticeItem">
							<span class="notice-span">{{text}}</span>
						</div>
						<template v-for="(item,index) in lenArr">
							<div class="notice-item" :key="index">
								<span class="notice-span">{{item}}</span>
							</div>
						</template>
					</div>
				</div>	
    	</div>
    </div>
</template>
<script>
export default {
  name:'notice',
  props:{
		text:{
			type:String,
			default:''
		},
		speed:{
			type:Number,
			default:.1
		},
	},
	data(){
	    return{
				lenArr:[],
				leftP:0,
				setIntervalTimer:null
	    }
	},
	mounted() {
		let noticeContentW = this.$refs.noticeContent.offsetWidth;
		let noticeItemW = this.$refs.noticeItem.offsetWidth;
		let le = Math.ceil(noticeContentW/noticeItemW);
		this.lenArr = [];
		for (var i = 0;i<le;i++){
			this.lenArr.push(this.text)
		}
		let setTimeoutTimer = setTimeout(()=>{
			clearTimeout(setTimeoutTimer);
			let noticeScrollR = this.$refs.noticeScroll;
			let noticeItemW1 = this.$refs.noticeItem.offsetWidth;
			this.setIntervalTimer = setInterval(()=>{
				this.leftP-= this.speed;
				if(this.leftP*-1>=noticeItemW1){
					this.leftP = 0;
				}
			},1.66)
		},0)	
	},
	deactivated(){
		if(this.setIntervalTimer){
			console.log('定时器销毁!');
			clearInterval(this.setIntervalTimer);
		}
	},
	destroyed() {
		if(this.setIntervalTimer){
			console.log('定时器销毁!');
			clearInterval(this.setIntervalTimer);
		}
	},
	methods:{
		stopFn(){
			if(this.setIntervalTimer){
				console.log('定时器销毁!');
				clearInterval(this.setIntervalTimer);
			}
		}
	}
	
	
}
</script>
<style lang="scss" scoped>
    .notice-container{
			position: relative;
            margin-top: 4px;
			height: 16px;
			.notice-div{
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 16px;
				line-height: 16px;
				z-index: 5;
				// padding: 0 16px;
				overflow: hidden;
				// background-color: #fff3e2;
				display: flex;
				.notice-content{
					width: 100%;
					height: 16px;
					line-height: 16px;
					overflow: hidden;
					display: flex;
					flex-wrap: nowrap;
					.notice-scroll{
						width: auto;
						height: 16px;
						line-height: 16px;
						display: flex;
						flex-wrap: nowrap;
						transform: translateX(0%);
						
					}	
				}
				
			}
		}
		.notice-item{
			box-sizing: border-box;
			width: auto;
			height: 16px;
			line-height: 16px;
			display: flex;
			flex-wrap: nowrap;
			padding-right: 10%;
			.notice-span{
				display: inline-block;
				height: 16px;
				line-height: 16px;
				white-space: nowrap;
				box-sizing: border-box;
				color: #fff;
                font-size: 14px;
			}
		}
		
</style>
