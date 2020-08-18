<template>
	<v-card :class="class_in" elevation="0">
		<!-- 数据不为空，但是已经加载全部，到底了 -->
		<v-card-text v-if="more_status == 'noMore' && list.length != 0" class="py-0 d-flex justify-space-around">
			<v-alert color="blue" elevation="0" colored-border dense>
				<strong>-----已经到底了-----</strong>
			</v-alert>
		</v-card-text>
		<!-- 还有下一页，可以点击加载更多 -->
		<v-card-actions v-if="more_status == 'more'" class="d-flex justify-space-around">
			<v-btn rounded large color="primary" @click="childMethod()">加载更多</v-btn>
		</v-card-actions>
		<!-- 数据为空且empty_show标记位true时，显示空组件 -->
		<v-card v-if="empty_show && list.length == 0">
			<bit-empty :tip="empty_tip?empty_tip:$CT.LIST_SIZE_0_MSG_YEWU"></bit-empty>
		</v-card>
	</v-card>
</template>

<script>
	export default {
		name: 'loadmore',
		props: {
			list: {
				type: Array,
				default: function() {
					return [];
				}
			},
			empty_tip: {
				type: String,
				default: ""
			},
			empty_show:{
				type: Boolean,
				default: true
			},
			class_in: {
				type: String,
				default: ""
			},
			more_status:{
				type: String,
				default: ""
			}
			
		},
		data() {
			return {
			}
		},
		created() {
		},
		watch: {
			data(nVal, oVal) {
			}
		},
		methods: {
			childMethod() {
				this.$emit('fatherFn');
			}
		}
	}
</script>

<style>
</style>
