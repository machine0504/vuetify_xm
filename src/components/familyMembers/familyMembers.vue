<template>
	<v-dialog content-class="bit-jtcy-dialog" v-model="dialogFamilyMembers" persistent max-width="90%" min-height="70%">
		<v-card style="height: 100%;">
			<v-card-title class="grey lighten-2 px-5 py-3"><span style="font-size: 1.2rem;line-height: 1.25rem;">添加家庭成员</span></v-card-title>
			<v-card-text>
				<div class="members-div">
					<div class="member-title">
						<span>罗永兴的家庭</span>
					</div>
					<!-- 家庭成员 配偶 -->
					
					<!-- 家庭成员 未成年子女 -->
				</div>
			</v-card-text>
			<v-divider></v-divider>
			<v-card-actions class="pa-1">
				<div style="width: 100%;display: flex;justify-content: center;align-items: center;">
					<v-btn color="error" class="bit-button px-2 mx-2" x-large min-width="100"  @click="cancelFn">取消</v-btn>
					<v-btn color="primary" class="bit-button px-2 mx-2" x-large min-width="100"  @click="okFn">保存</v-btn>
				</div>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>
<script>
export default {
	name: 'FamilyMembers',
	components: {},
	props:{
		dialogFamilyMembers:{
			type:Boolean,
			default:false
		}
	},
	data() {
		return {};
	},
	mounted() {},
	methods: {
		cancelFn(){
			this.$emit('cancel');
		},
		okFn(){
			this.$emit('ok');
		}
	}
};
</script>
<style lang="scss" scoped></style>
