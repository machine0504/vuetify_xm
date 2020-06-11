<template>
    <v-container fluid>
		<div class="hidden-xs-only">
			<v-divider class="dividerMargin"></v-divider>
			<div class="btnRight">
				<v-btn class="btnRightInner" color="info" small>提交</v-btn>
				<v-btn class="btnRightInner" color="info" small>回退</v-btn>
				<v-btn class="btnRightInner" color="error" small>删除</v-btn>
				<v-btn class="btnRightInner" color="info" small>报表输出</v-btn>
			</div>
		</div>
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
					v-model="selected"
                    :headers="headers"
                    :items="items"
                    :search="search"
					item-key="ywbh"
					show-select
					class="elevation-1"
             ></v-data-table>
		</v-card>
                <!-- card 显示           -->
           <!-- <v-container class="hidden-sm-and-up" fluid>
                <v-data-iterator
                        :items="items"
                        :search="search"
                >
                    <template v-slot:default="props">
                        <v-row>
                            <v-col
                                    v-for="item in props.items"
                                    :key="item.name"
                                    cols="12"
                                    sm="6"
                                    md="4"
                                    lg="3"
                            >
                                <v-card>
                                    <v-list dense>
                                        <v-list-item
                                                v-for="(key, index) in headers"
                                                :key="index"
                                        >
                                            <v-list-item-content>{{ key.text }}:
                                            </v-list-item-content>
                                            <v-list-item-content class="align-end">{{
                                                item[key.value.toLowerCase()] }}
                                            </v-list-item-content>
                                        </v-list-item>
                                    </v-list>
									<v-row align="center">
										<v-col class="text-center" cols="12" sm="12">
											<v-btn class="btnRightInner" color="info" small>提交</v-btn>
											<v-btn class="btnRightInner" color="info" small>回退</v-btn>
											<v-btn class="btnRightInner" color="error" small>删除</v-btn>
											<v-btn class="btnRightInner" color="info" small>报表输出</v-btn>
										</v-col>
									</v-row>
                                </v-card>
                            </v-col>
                        </v-row>
                    </template>
                </v-data-iterator>
            </v-container> -->
        <!-- </v-card> -->
    </v-container>
</template>

<script>
    export default {
        data() {
            return {
                search: '',
				selected: [],
                headers: [
                    {
                        text: '宗地1',
                        align: 'start',
                        sortable: false,
                        value: 'xh',
                    },
                    {text: '宗地2', value: 'ywbh'},
                    {text: '坐落', value: 'zl'},
                    {text: '宗地面积(㎡)', value: 'zdmj'},
                    {text: '宗地用途', value: 'tdyt'}
                ],
                items: [
                    {
                        xh: '1',
                        ywbh: '202006020001',
                        zl: '西安市雁塔区高新路6号6栋1单元1002室',
                        zdmj: '1998.88',
                        tdyt: '住宅'
                    },
                    {
                        xh: '2',
                        ywbh: '202006020002',
                        zl: '西安市雁塔区高新路6号6栋1单元1001室',
                        zdmj: '2009.67',
                        tdyt: '商用'
                    },
                ],
            }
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
