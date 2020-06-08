<template>
    <v-container id="wrap" fluid>
        <v-container id="head">
            <v-row justify="space-between" align="center" v-if="isShowBar">
                <v-icon dark large @click="returnPage">mdi-chevron-left</v-icon>
                <span style="color:#ffffff;margin-right:20px;font-size:18px">注册</span>
            </v-row>
        </v-container>
        <v-form
                ref="form"
                v-model="valid"
        >
            <v-container id="content">
                <v-row justify="center">
                    <v-btn class="mx-2" fab dark large color="#9575cd" min-width="100" min-height="100" depressed>
                        <v-icon dark x-large>mdi-camera-outline</v-icon>
                    </v-btn>
                </v-row>

                <v-row>
                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-account-outline"
                                dark
                                placeholder="请输入登录名称"
                                color="#9575cd"
                                :rules="validateRules.nameRules"
                                v-model="user.dlmm"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-text-field dense prepend-icon="mdi-lock" dark placeholder="请输入登录密码" color="#9575cd"
                                      :rules="validateRules.pasRules" v-model="user.dlmm"></v-text-field>
                    </v-col>

                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-account-outline"
                                dark
                                placeholder="请输入真实姓名"
                                color="#9575cd"
                                :rules="validateRules.nameRules"
                                v-model="user.grqch"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-badge-account-horizontal-outline"
                                dark
                                placeholder="请输入身份证号"
                                color="#9575cd"
                                :rules="validateRules.IDRules"
                                v-model="user.zjhm"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-select dense :items="gjItems" label="请选择国籍" solo light v-model="user.gj"
                                  :rules="validateRules.NOEmpty"></v-select>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-select dense :items="zjlxItems" label="请选择证件类别" solo light v-model="user.zjlb"
                                  :rules="validateRules.NOEmpty"></v-select>
                    </v-col>

                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-badge-account-horizontal-outline"
                                dark
                                placeholder="请输入发证机关"
                                color="#9575cd"
                                :rules="validateRules.NOEmpty"
                                v-model="user.fzjg"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-tablet-android"
                                dark
                                placeholder="请输入联系地址"
                                color="#9575cd"
                                :rules="validateRules.NOEmpty"
                                v-model="user.dz"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-badge-account-horizontal-outline"
                                dark
                                placeholder="请输入邮编"
                                color="#9575cd"
                                :rules="validateRules.NOEmpty"
                                v-model="user.yb"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-badge-account-horizontal-outline"
                                dark
                                placeholder="请输入所属行业"
                                color="#9575cd"
                                :rules="validateRules.NOEmpty"
                                v-model="user.sshy"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-tablet-android"
                                dark
                                placeholder="请输入联系电话"
                                color="#9575cd"
                                :rules="validateRules.mobileRules"
                                v-model="user.lxdh"
                        ></v-text-field>
                    </v-col>

                    <v-col cols="12" sm="6" style="display:flex">
                        <v-text-field
                                dense
                                prepend-icon="mdi-whatsapp"
                                dark
                                placeholder="请输入验证码"
                                color="#9575cd"
                                style="width:60%"
                                :rules="validateRules.validateCodeRules"
                        ></v-text-field>
                        <v-btn depressed color="#64b5f6" dark ripple>点击获取</v-btn>
                    </v-col>

                    <v-col cols="12" sm="6">
                        <v-text-field
                                dense
                                prepend-icon="mdi-badge-account-horizontal-outline"
                                dark
                                placeholder="请输入微信号"
                                color="#9575cd"
                                :rules="validateRules.NOEmpty"
                                v-model="user.wxno"
                        ></v-text-field>
                    </v-col>

                </v-row>


                <v-row justify="center" align="center">
                    <v-checkbox
                            v-model="checkbox"
                            :rules="[v => !!v || 'You must agree to continue!']"
                            label="Do you agree?"
                            required
                            dark
                    ></v-checkbox>
                    <a href="#">用户须知</a>
                </v-row>
                <v-row justify="center">
                    <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="commit">
                        Register
                        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
                    </v-btn>
                </v-row>

            </v-container>
        </v-form>
    </v-container>
</template>
<script>
    import {isSystem} from "../../common/system";
    import {NOEmpty, IDRules, nameRules, mobileRules, pasRules, validateCodeRules} from '../../common/validate-rules'


    export default {
        data() {
            return {
                //form表单校验结果
                valid: true,
                //form 输入项
                user: {
                    dwxh: null,
                    grqch: "",
                    zjlb: "",
                    zjhm: "",
                    gj: "",
                    sshy: "",
                    fzjg: "",
                    wxno: null,
                    lxdh: "",
                    dz: "",
                    yb: '',
                    dlzh: "",
                    dlmm: "",
                },
                //form 选择列表
                gjItems: ['中国'],
                zjlxItems: ['居民身份证', '军官证'],

                //用户须知 checkbox
                checkbox: false,
                //显示本页面bar
                isShowBar: true,

                //校验规则
                validateRules: {
                    NOEmpty,
                    IDRules,
                    nameRules,
                    mobileRules,
                    pasRules,
                    validateCodeRules
                },
            }

        },
        created() {
            // console.log(isSystem());
            this.isShowBar = isSystem();
        },
        methods: {
            returnPage() {
                this.$router.go(-1)
            },
            goPage() {
                this.$router.replace('/login')
            },
            commit() {
                //校验
                this.$refs.form.validate()
                if (this.valid) {
                    this.$http.post('/newuser/register', this.user).then(resp => {
                        //登录成功后 操作 resp.data 时后台json
                        console.log(resp.data)

                        //跳转至登录页面
                        this.$router.replace('/login')


                    }).catch((err) => {
                        this.$message.error(err)
                    })
                } else {
                    this.$message.error('输入校验不合格!')
                }

            }
        }
    }
    ;
</script>
<style scoped>
    #wrap {
        background: linear-gradient(to top, #9575cd 10%, #64b5f6 100%);
        height: 100%;
    }

    #head {
        position: fixed;
        left: 0;
        top: 0;
        z-index: 99;
    }

    #content {
        margin-top: 30px;
    }
</style>
