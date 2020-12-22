<template>
		<!-- 按钮 -->
    <div class="classbts" v-if="btnType&&JSON.stringify(btnType)!='{}'">
    	<template>
    		<div class="btn-div"  ref="btn">
    			<v-row justify="center">
    				<v-col class="px-0 pt-0 pb-1" cols="10" sm="7" md="6" lg="4">
    					<bit-tip :tip="btnType.tip" center nowrap></bit-tip>
    					<div class="mt-2" style="display: flex;justify-content: center;align-items: center;width: 100%;min-width: 90px;">
    						<v-btn v-for="(btn, index) in btnType.btns" :key="'index_btn'+index" class="bit-button px-2 mx-2" x-large min-width="90" dark :color="btn.color ? btn.color : '#FF9652'" @click="btnClick(index)">
    							{{ btn.str }}
    						</v-btn>
    					</div>
    				</v-col>
    			</v-row>
    		</div>
    	</template>
    </div>
</template>
<script>
export default {
	name: 'btn',
	props: {
		btnType: {
			type: Object,
			default: () => {
				return {};
			}
		}
	},
	components: {},
	data() {
		return {}
	},
	created() {},
	watch: {},
	mounted() {},
	methods: {
		btnClick(index){
			this.$parent.btnType.btns[index].fn();
		}
	}
};
</script>
<style lang="scss" scoped>
	.classbts{
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: 4;
		background: rgba(255,255,255,.9);
		box-sizing: border-box;
		border-top: 1px solid rgba(0, 0, 0, 0.02);
	}
</style>
