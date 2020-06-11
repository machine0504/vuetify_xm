<template>
    <v-container fluid>
            <!-- <v-card-title>
                中介
                <v-spacer></v-spacer>
                <v-text-field
                        v-model="search"
                        append-icon="mdi-magnify"
                        label="Search"
                        single-line
                        hide-details
                ></v-text-field>
            </v-card-title> -->
		<v-card>
            <!-- table 显示           -->
            <v-data-table
                    :headers="headers"
                    :items="zdData"
                    :search="search"
					item-key="ywbh"
					class="elevation-1"
             ></v-data-table>
		</v-card>
    </v-container>
</template>

<script>
    export default {
        data() {
            return {
                search: '',
                headers: [
                    {
                        text: '序号',
                        align: 'start',
                        sortable: false,
                        value: 'xh',
                    },
                    {text: '业务编号', value: 'ywbh',align: 'center',},
                    {text: '宗地序号', value: 'zdxh',align: 'center',},
                    {text: '行政区划', value: 'qhxh',align: 'center',},
                    {text: '路街巷', value: 'ljx',align: 'center',},
					{text: '东至', value: 'dz',align: 'center',},
					{text: '坐落', value: 'zl',align: 'center',},
					{text: '宗地面积(㎡)', value: 'zdmj',align: 'center',},
					{text: '宗地用途', value: 'tdyt',align: 'center',}
                ],
				zdData:[],
            }
        },
		created(){
			for (var i=0; i < this.zdData.length;i++){
				let num = i+1;
				let zd = this.zdData[i];
				let headObj = {
					text: '宗地'+num,
					value: 'ywbh',
					align: 'center'
				}
				this.headers.push(headObj);
			}
		},
		methods: {
		}
    }
</script>


<style scope>
    .myCard {
        padding: 15px 10px 5px 10px;
    }

    .myCard > div {
        margin-top: 15px;
    }
	
	.dividerMargin {
		margin: 10px 0 8px 0;
	}
	
	.btnRight {
		text-align: right;
		margin-bottom: 10px;
	}
	
	.btnRightInner {
		margin-right: 10px;
	}
</style>
