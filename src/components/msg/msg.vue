<template>
	<div>
		<v-snackbar v-model="show" :color="color" dismissible top :timeout="time" class="snackbar">{{ msg }}</v-snackbar>
	</div>
</template>
<script>
export default {
	name:'Msg',
    props:{
		show:{
			type:Boolean,
			default:false
		},
		msg:{
			type:String,
			default:''
		},
		color:{
			type:String,
			default:'#2196f3'
		},
		time:{
			type: Number,
			default:3000
		}
	},
	data(){
	    return{
	
	    }
	},
	mounted() {
		
	},
	methods:{
		
	}
	
}
</script>
<style lang="scss" scoped>
    
</style>
