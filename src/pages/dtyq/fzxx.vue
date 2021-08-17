<template>
    <div class="table">
        <!-- 编辑&更新内容区域 -->
        <div class="mask" v-show="isShow">
            <div class="content">
                <p>分组名称 <input type="text" v-model="fzxxData.fzmc"></p>
                <p>所属页签 <input type="text" v-model="fzxxData.ssyq"></p>
                <p>分组排序 <input type="text" v-model="fzxxData.fzpx"></p>
                <p>父级分组 <input type="text" v-model="fzxxData.fjfz"></p>
                <p>说明 <input type="text" v-model="fzxxData.sm"></p>
                <p>注销记录 <input type="text" v-model="fzxxData.zxjl"></p>
                <p>被注销记录 <input type="text" v-model="fzxxData.bzxjl"></p>
                <input type="button" @click="updateFzxx()" value="更新"/>
                <input type="button" @click="isShow=false" value="取消"/>
            </div>
        </div>
        <!-- 新增区域 -->
        <div class="insert">
            <table>
                <thead>
                <tr>
                    <th>分组名称</th>
                    <th>所属页签</th>
                    <th>分组排序</th>
                    <th>父级分组</th>
                    <th>说明</th>
                    <th>注销记录</th>
                    <th>被注销记录</th>
                    <th>操作</th>
                </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input type="text" v-model="fzmc">
                        </td>
                        <td>
                            <input type="text" v-model="ssyq">
                        </td>
                        <td>
                            <input type="text" v-model="fzpx">
                        </td>
                        <td>
                            <input type="text" v-model="fjfz">
                        </td>
                        <td>
                            <input type="text" v-model="sm">
                        </td>
                        <td>
                            <input type="text" v-model="zxjl">
                        </td>
                        <td>
                            <input type="text" v-model="bzxjl">
                        </td>
                        <td>
                            <input type="button" @click="insert()" value="新增"/>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <!-- 显示区域 -->
        <div class="fztable">
            <table >
                <thead>
                <tr>
                    <th>分组序号</th>
                    <th>分组名称</th>
                    <th>所属页签</th>
                    <th>分组排序</th>
                    <th>父级分组</th>
                    <th>说明</th>
                    <th>注销记录</th>
                    <th>被注销记录</th>
                    <th>操作</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="fzxx in this.listData" :key="fzxx">
                    <td v-text="fzxx.fzxh"></td>
                    <td v-text="fzxx.fzmc"></td>
                    <td v-text="fzxx.ssyq"></td>
                    <td v-text="fzxx.fzpx"></td>
                    <td v-text="fzxx.fjfz"></td>
                    <td v-text="fzxx.sm"></td>
                    <td v-text="fzxx.zxjl"></td>
                    <td v-text="fzxx.bzxjl"></td>
                    <td>
                        <input type="button" @click="editFzxx(fzxx)" value="编辑"/>
                        <input type="button" @click="deleteFzxx(fzxx.fzxh)" value="删除"/>
                    </td>
                </tr>
                </tbody>
            </table>
            <!-- 分页按钮 -->
            <div class="page">
                <input type="button" value="上页" @click="prePage()">
                <input type="button" value="下页" @click="nextPage()">
            </div>
        </div>
    </div>

</template>

<script>
    export default {
        data() {
            return {
                fzmc: "",
                ssyq: null,
                fzpx: null,
                fjfz: null,
                sm: "",
                zxjl: null,
                bzxjl: null,
                //接口返回参数
                listData: [],
                isShow: false,
                currentPage: 1,
                pageSize: 10,
                pageTotal: 1,
                fzxxData: {}
            };
        },
        mounted() {
            this.getAll();
        },
        create() {},
        methods: {
            getAll() {
                // 查询分页参数
                let  data = {
                    currentPage:this.currentPage,
                    pageSize:this.pageSize
                }
                let jsonParam = JSON.stringify(data);
                console.log(jsonParam)
                this.$http.post("/dtyq/fzxx/all", data).then((res) => {
                    console.log(res);
                    if (res !== null) {
                        // 拿到数据
                        this.listData = res.rows;
                        this.pageTotal = res.pageTotal;
                        console.log(this.listData);
                    }
                });
            },
            insert() {
                let fzxx = {
                    fzmc: this.fzmc,
                    ssyq: this.ssyq,
                    fzpx: this.fzpx,
                    fjfz: this.fjfz,
                    sm: this.sm,
                    zxjl: this.zxjl,
                    bzxjl: this.bzxjl
                };
                // 将数据置为空
                this.fzmc = "";
                this.ssyq = null;
                this.fzpx = null;
                this.fjfz = null;
                this.sm = "";
                this.zxjl = null;
                this.bzxjl = null;
                console.log("新增分组信息:",fzxx)
                this.$http.post("/dtyq/fzxx/save", fzxx).then((res) => {
                    console.log(res)
                    if (res !== null){
                        console.log(res + "==========");
                        alert("分组信息数据保存成功");
                        // 刷新listData集合
                        this.getAll();
                    }
                });
            },
            updateFzxx() {
                // 更新分组信息
                this.isShow = false;
                this.$http.post("/dtyq/fzxx/update", this.fzxxData)
                    .then((res) => {
                        if (res != null) {
                            alert("更新成功");
                            // 刷新listData集合
                            this.getAll();
                        }
                    });
                // 重置分组信息编辑内容
                this.fzxxData = {};
            },
            deleteFzxx(fzxh) {
                this.$http.delete("/dtyq/fzxx/delete/" + fzxh).then((res) => {
                    if (res !== null) {
                        console.log(res)
                        alert(res.msg);
                        // 刷新listData集合
                        this.getAll();
                    }
                });
            },
            editFzxx(fzxx) {
                console.log(fzxx);
                this.fzxxData = {
                    fzxh: fzxx.fzxh,
                    fzmc: fzxx.fzmc,
                    ssyq: fzxx.ssyq,
                    fzpx: fzxx.fzpx,
                    fjfz: fzxx.fjfz,
                    sm: fzxx.sm,
                    zxjl: fzxx.zxjl,
                    bzxjl: fzxx.bzxjl
                };
                // 显示编辑&更新框
                this.isShow = true;
            },
            nextPage() {
                let data = {
                    currentPage:this.currentPage += 1,
                    pageSize:this.pageSize
                }
                if(this.currentPage > this.pageTotal){
                    this.currentPage = this.pageTotal;
                }
                if (data.currentPage > this.pageTotal){
                    data.currentPage = this.pageTotal;
                }
                this.$http.post("/dtyq/fzxx/all", data).then((res) => {
                    console.log(res);
                    if (res !== null) {
                        // 拿到数据
                        this.listData = res.rows;
                        console.log(this.listData);
                    }
                });
            },
            prePage() {
                let data = {
                    currentPage: this.currentPage -= 1,
                    pageSize: this.pageSize
                }
                if(this.currentPage === 0){
                    this.currentPage = 1;
                }
                if (data.currentPage === 0){
                    data.currentPage = 1;
                }
                this.$http.post("/dtyq/fzxx/all", data).then((res) => {
                    console.log(res);
                    if (res !== null) {
                        // 拿到数据
                        this.listData = res.rows;
                        console.log(this.listData);
                    }
                });
            }
        }
    }

</script>

<style scoped>
    .page{
        position: relative;
    }
    .content{
        background-color: white;
        left: 40%;
        position: fixed;
        top: 30%;
        width: 300px;
        height: 300px;
        z-index: 25;
    }
    .content input[type=button]{
        width: 70px;
        background-color: rgb(50,120,180);
        padding: 5px 20px;
        letter-spacing: 5px;
        color: #eee;
    }

    .content p{
        margin-right: 20px;
    }

    .content input{
        width: 100px;
        padding: 5px 10px;
        font-size: 14px;
        border-radius: 4px;
        outline: none;
        border: 1px solid #aaa;
    }

    .insert {
        text-align: center;
    }

    .fztable {
        text-align: center;
    }

    .table.fztable table tr td a{
        color: #369;
        text-decoration: none;
    }

    .table .fztable{
        padding: 20px;
    }

    .table .fztable table{
        width: 100%;
        border: 1px solid #ccc;
        border-collapse: collapse;
    }

    .table .fztable table tr td,.table .fztable table tr th{
        padding: 10px;
        border: 1px solid #ccc;
        text-align: center;
        font-size: 14px;
        line-height: 14px;
    }

    .table .fztable table tr td a{
        color: #369;
        text-decoration: none;
    }

    .table .fztable table .firstCol{
        width: 50px;
    }

    .table{
        width: 100%;
        margin: 50px auto;
        border: 1px solid #ccc;
        border-radius: 5px;
    }

    .table .insert{
        border-bottom: 1px solid #ccc;
        padding: 5px;
    }

    .table .insert label{
        margin-right: 20px;
    }

    .table .insert input{
        width: 100px;
        padding: 5px 5px;
        font-size: 14px;
        border-radius: 4px;
        outline: none;
        border: 2px solid #aaa;
    }

    .table .insert input[type=button]{
        width: 70px;
        background-color: rgb(50,120,180);
        letter-spacing: 5px;
        color: #eee;
    }

    .table .insert .xz{
        margin-left: 50px;
    }

    .table .fztable input[type=button]{
        width: 70px;
        background-color: rgb(50,120,180);
        padding: 5px 20px;
        letter-spacing: 5px;
        color: #eee;
    }

    .fztable.page input[type=button]{
        width: 80px;
        background-color: rgb(50,120,180);
        padding: 5px 20px;
        letter-spacing: 5px;
        color: #eee;
    }


</style>