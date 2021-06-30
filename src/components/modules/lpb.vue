<template>
	<div class="lpb-container" :style="{ width: +wid ? +wid + 'px' : '100%' }" v-if="show">
		<div class="lpb-tool">
			<div class="tip-div">
				<span>{{ tip }}</span>
			</div>
			<div class="switch-div">
				<template v-if="type === 'select'">
					<bit-checkbox radio v-model="data.sfyx" :items="[{ text: '全选', value: '1' }]" @change="zhClickFn"></bit-checkbox>
				</template>
			</div>
		</div>
		<div class="lpb-div" :style="{ height: hei ? +hei + 'px' : 'auto' }">
			<div class="lpb-div-top">
				<div class="l" :class="{ dyselect: data.dy[dyIndex].sfyx == '1' }" @click="dyClickFn(data.dy[dyIndex])">楼层</div>
				<div class="r">
					<v-btn fab x-small color="#77b5e9" :disabled="dyIndex === 0" @click="dyIndexFn('sub')"><v-icon color="#fff">mdi-chevron-double-left</v-icon></v-btn>
					<span>{{ data.dy[dyIndex].dy }}单元</span>
					<v-btn fab x-small color="#77b5e9" :disabled="dyIndex === data.dy.length - 1" @click="dyIndexFn('add')"><v-icon color="#fff">mdi-chevron-double-right</v-icon></v-btn>
				</div>
			</div>
			<div class="lpb-div-content" :style="{ maxHeight: $bit.deviceType == 'PC' ? '550px' : '300px' }" @touchstart="swipeFn" @touchmove="swipeFn" @touchend="swipeFn">
				<div class="lc-div" :style="{ minHeight: +hei - 57 + 'px' }">
					<div class="l">
						<template v-for="(c, index) in data.dy[dyIndex].c">
							<span :key="index" class="lc-span" :class="{ cselect: c.sfyx == '1' }" @click="cClickFn(c)">{{ c.qsc }}</span>
						</template>
					</div>
				</div>
				<div class="f-div" :style="{ minHeight: +hei - 57 + 'px' }">
					<div class="f-div-scroll" :style="{ minHeight: +hei - 57 + 'px' }" ref="fDivScrollRef">
						<template v-for="(c, index1) in data.dy[dyIndex].c">
							<span :key="'rWidth_' + index1" class="hidden">{{ rWidthFn(c.h.length) }}</span>
							<div :key="index1" class="r" :style="{ width: rWidth + 'px' }">
								<template v-for="(h, index2) in c.h">
									<template v-if="$bit.deviceType != 'PC' || type === 'select'">
										<span :key="index2" class="f-span" :class="{ hselect: h.sfyx == '1' }" @click="hClickFn(h)">{{ h.fh }}</span>
									</template>
									<template v-if="$bit.deviceType == 'PC' && type === 'read' && tipzd">
										<v-tooltip top :key="index2">
											<template v-slot:activator="{ on, attrs }">
												<span v-bind="attrs" v-on="on" :key="index2" class="f-span" :class="{ hselect: h.sfyx == '1' }" @click="hClickFn(h)">{{ h.fh }}</span>
											</template>
											<div class="tooltip-div">
												<template v-for="(tip, index3) in tipzdArrFn(h)">
													<div class="item-div" style="display: flex;justify-content: flex-start;align-items: flex-start;font-size: 16px;" :key="index3">
														<span class="l" style="display: flex;">
															<span style="display: inline-block;white-space: nowrap;">{{ tip.text }}</span>
															<span style="display: inline-block;margin-right: 6px;">: </span>	
														</span>
														<span class="r" style="display: inline-block;">
															<span>{{ tip.value }}</span>
															<span v-if="tip.dw" style="color: #F0AD4E;">{{ tip.dw }}</span>
														</span>
													</div>
												</template>
											</div>
										</v-tooltip>
									</template>
								</template>
							</div>
						</template>
					</div>
				</div>
			</div>
		</div>
		<!-- 弹出框 -->
		<v-dialog v-model="dialogData.show" persistent max-width="600px">
			<v-card>
				<v-card-text class="py-3 px-4 pb-2">
					<div class="tooltip-div">
						<template v-for="(tip, index3) in dialogData.data">
							<div class="item-div" style="display: flex;justify-content: flex-start;align-items: flex-start;font-size: 16px;" :key="index3">
								<span class="l" style="display: flex;">
									<span style="display: inline-block;white-space: nowrap;color: #333;">{{ tip.text }}</span>
									<span style="display: inline-block;margin-right: 6px;">: </span>	
								</span>
								<span class="r" style="display: inline-block;">
									<span>{{ tip.value }}</span>
									<span v-if="tip.dw" style="color: #F0AD4E;">{{ tip.dw }}</span>
								</span>
							</div>
						</template>
					</div>
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn color="primary" @click="dialogData.close">知道了</v-btn>
					<v-spacer></v-spacer>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</div>
</template>
<script>
export default {
	components: {},
	props: {
		hei: {
			type: Number || String,
			default: 0
		},
		wid: {
			type: Number || String,
			default: 0
		},
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		tip: {
			type: String,
			default: ''
		},
		type: {
			type: String,
			default: 'read'
		},
		tipzd: {
			type: Array,
			default: () => {
				return [];
			}
		},
	},
	data() {
		return {
			dyIndex: 0,
			rWidth: 0,
			show: false,
			dialogData:{
				show:false,
				data:[],
				close:()=>{
					this.dialogData.show = false;
					this.dialogData.data = [];
				}
			}
		};
	},
	mounted() {
		this.show = true;
		let timer = setTimeout(async () => {
			clearTimeout(timer);
			this.rWidth = this.$refs.fDivScrollRef.offsetWidth;
		}, 0);
	},
	methods: {
		swipeFn(e) {
			e.stopPropagation();
			//e.preventDefault();
		},
		//计算宽度
		rWidthFn(len) {
			this.rWidth = +this.rWidth < 100 * len ? 100 * len : this.rWidth;
		},
		//单元的切换
		dyIndexFn(type) {
			let resultIndex = this.dyIndex;
			if (type === 'add') {
				resultIndex++;
			} else if (type === 'sub') {
				resultIndex--;
			}
			if (resultIndex >= 0 && resultIndex < this.data.dy.length && resultIndex !== this.dyIndex) {
				this.dyIndex = resultIndex;
			}
		},
		//户点击
		hClickFn(h) {
			if (this.type === 'select') {
				this.hSelectFn(h);
			} else if (this.type === 'read') {
				this.dialogData.data = this.tipzdArrFn(h);
				this.dialogData.show = true;
			}
		},
		//层点击
		cClickFn(c) {
			if (this.type === 'select') {
				this.cSelectFn(c);
			} else if (this.type === 'read') {
			}
		},
		//单元点击
		dyClickFn(dy) {
			if (this.type === 'select') {
				this.dySelectFn(dy);
			} else if (this.type === 'read') {
			}
		},
		//幢点击
		zhClickFn(ev) {
			if (this.type === 'select') {
				this.zhSelectFn(ev);
			} else if (this.type === 'read') {
			}
		},
		//户选择
		hSelectFn(h) {
			if (h.sfyx == '1') {
				h.sfyx = '0';
			} else {
				h.sfyx = '1';
			}
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//层选择
		cSelectFn(c) {
			if (c.sfyx == '1') {
				c.sfyx = '0';
			} else {
				c.sfyx = '1';
			}
			c.h.forEach(val => {
				val.sfyx = c.sfyx;
			});
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//单元选择
		dySelectFn(dy) {
			if (dy.sfyx == '1') {
				dy.sfyx = '0';
			} else {
				dy.sfyx = '1';
			}
			dy.c.forEach(val1 => {
				val1.sfyx = dy.sfyx;
				val1.h.forEach(val2 => {
					val2.sfyx = dy.sfyx;
				});
			});
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//幢选择
		zhSelectFn(ev) {
			if (+ev == '1') {
				this.data.sfyx = '1';
			} else {
				this.data.sfyx = '0';
			}
			this.data.dy.forEach(val1 => {
				val1.c.forEach(val2 => {
					val2.sfyx = this.data.sfyx;
					val2.h.forEach(val3 => {
						val3.sfyx = this.data.sfyx;
					});
				});
			});
			this.ztJudgeFn();
			this.$forceUpdate();
		},
		//状态判断
		ztJudgeFn() {
			let allDy = true;
			this.data.dy.forEach(valDy => {
				let allC = true;
				valDy.c.forEach(valC => {
					let allH = true;
					valC.h.forEach(valH => {
						if (valH.sfyx != '1') {
							valC.sfyx = '0';
							valDy.sfyx = '0';
							this.data.sfyx = '0';
							allH = false;
						}
					});
					if (allH) {
						valC.sfyx = '1';
					} else {
						valC.sfyx = '0';
					}
					if (valC.sfyx != '1') {
						valDy.sfyx = '0';
						this.data.sfyx = '0';
						allC = false;
					}
				});
				if (allC) {
					valDy.sfyx = '1';
				} else {
					valDy.sfyx = '0';
				}
				if (valDy.sfyx != '1') {
					this.data.sfyx = '0';
					allDy = false;
				}
			});
			if (allDy) {
				this.data.sfyx = '1';
			} else {
				this.data.sfyx = '0';
			}
		},
		//提示方法
		tipzdArrFn(h) {
			let tipzdArr = [];
			this.tipzd.forEach(val => {
				let lsObj = { ...val };
				switch (val.dw) {
					case '万元':
						lsObj.value = h[val.zd] ? +h[val.zd] / 10000 : '';
						break;
					default:
						lsObj.value = h[val.zd] ? h[val.zd] : '';
						break;
				}
				tipzdArr.push(lsObj);
			});
			return tipzdArr;
		}
	}
};
</script>
<style lang="scss" scoped>
.lpb-tool {
	display: flex;
	justify-content: space-between;
	align-items: center;
	.tip-div {
		padding: 0 10px;
		span {
			line-height: 40px;
			color: #f0ad4e;
			font-size: 14px;
		}
	}
	.switch-div {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		line-height: 40px;
		padding: 0 16px;
	}
}

.lpb-container {
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.lpb-div {
	width: 100%;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	border: 1px solid rgb(209, 212, 214);
	font-size: 16px;
	.lpb-div-top {
		width: 100%;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		background-color: rgb(241, 242, 243);
		.l {
			width: 120px;
			height: 55px;
			display: flex;
			justify-content: center;
			align-items: center;
			border-right: 1px solid rgb(209, 212, 214);
			border-bottom: 1px solid rgb(209, 212, 214);
			cursor: pointer;
			-webkit-user-select: none;
			-moz-user-select: none;
			-ms-user-select: none;
			user-select: none;
			-webkit-tap-highlight-color: transparent;
			-webkit-touch-callout: none;
			&.dyselect {
				background-color: #1976d2 !important;
				color: #fff;
			}
		}
		.r {
			width: calc(100% - 120px);
			height: 55px;
			display: flex;
			justify-content: space-around;
			align-items: center;
			border-bottom: 1px solid rgb(209, 212, 214);
			overflow: hidden;
		}
	}
	.lpb-div-content {
		width: 100%;
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		overflow: hidden;
		overflow-y: scroll;
		.lc-div {
			width: 120px;
			border-right: 1px solid rgb(209, 212, 214);
			.l {
				width: 120px;
				display: flex;
				justify-content: center;
				align-items: center;
				border-right: 1px solid rgb(209, 212, 214);
				border-bottom: 1px solid rgb(209, 212, 214);
				cursor: pointer;
				-webkit-user-select: none;
				-moz-user-select: none;
				-ms-user-select: none;
				user-select: none;
				-webkit-tap-highlight-color: transparent;
				-webkit-touch-callout: none;
				&.dyselect{
					background-color:#1976d2 !important;
					color: #fff;
				}
			}
			.r{
				width: calc(100% - 120px);
				height: 55px;
				display: flex;
				justify-content: space-around;
				align-items: center;
				border-bottom: 1px solid rgb(209, 212, 214);
				overflow: hidden;
			}
		}
		.lpb-div-content{
			width: 100%;
			display: flex;
			justify-content: flex-start;
			align-items: flex-start;
			overflow: hidden;
			overflow-y: scroll;
			max-height: 550px;
			.lc-div{
				width: 120px;
				border-right: 1px solid rgb(209, 212, 214);
				.l{
					width: 120px;
					height: 55px;
					display: flex;
					justify-content: center;
					align-items: center;
					border-bottom: 1px solid rgb(209, 212, 214);
					cursor: pointer;
					-webkit-user-select: none;
					-moz-user-select: none;
					-ms-user-select: none;
					user-select: none;
					-webkit-tap-highlight-color: transparent;
					-webkit-touch-callout: none;
					&.cselect {
						background-color: #1976d2 !important;
						color: #fff;
					}
				}
			}
		}
		.f-div {
			height: 100%;
			width: calc(100% - 120px);
			.f-div-scroll {
				overflow: visible;
				overflow-x: scroll;
				.r {
					display: flex;
					flex-wrap: nowrap;
					justify-content: flex-start;
					align-items: center;
					height: 55px;
					border-bottom: 1px solid rgb(209, 212, 214);
				}
			}
		}
	}
	.f-span {
		display: flex;
		flex-wrap: nowrap;
		justify-content: center;
		align-items: center;
		min-width: 80px;
		height: 40px;
		padding: 0 20px;
		border-radius: 10px;
		background-color: #eae9e8;
		color: #313131;
		font-size: 600;
		margin: 5px 10px;
		cursor: pointer;
		-webkit-user-select: none;
		-moz-user-select: none;
		-ms-user-select: none;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		-webkit-touch-callout: none;
		&.hselect {
			background-color: #1976d2 !important;
			color: #fff;
		}
	}
}
</style>
