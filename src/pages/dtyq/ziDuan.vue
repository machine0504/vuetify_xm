<template>
    <div class="table">
        <!-- 编辑&更新内容区域 -->
        <div class="mask" v-show="isShow">
            <div class="content">
                <p>字段中文名称 <input type="text" v-model="ziduanData.zdzwmc"></p>
                <p>字段英文名称 <input type="text" v-model="ziduanData.zdywmc"></p>
                <p>字段顺序 <input type="text" v-model="ziduanData.zdsx"></p>
                <p>所属页签 <input type="text" v-model="ziduanData.ssyq"></p>
                <p>显示类型 <input type="text" v-model="ziduanData.xslx"></p>
                <p>说明 <input type="text" v-model="ziduanData.sm"></p>
                <p>注销记录 <input type="text" v-model="ziduanData.zxjl"></p>
                <p>被注销记录 <input type="text" v-model="ziduanData.bzxjl"></p>
                <input type="button" @click="updateZd()" value="更新"/>
                <input type="button" @click="isShow=false" value="取消"/>
            </div>
        </div>
        <!-- 新增区域 -->
        <div class="insert">
            <table>
                <thead>
                <tr>
                    <th>字段中文名称</th>
                    <th>字段英文名称</th>
                    <th>字段顺序</th>
                    <th>所属页签</th>
                    <th>显示类型</th>
                    <th>说明</th>
                    <th>注销记录</th>
                    <th>被注销记录</th>
                </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input type="text" v-model="ziduanData.zdzwmc">
                        </td>
                        <td>
                            <input type="text" v-model="ziduanData.zdywmc">
                        </td>
                        <td>
                            <input type="text" v-model="ziduanData.zdsx">
                        </td>
                        <td>
                            <input type="text" v-model="ziduanData.ssyq">
                        </td>
                        <td>
                            <input type="text" v-model="ziduanData.xslx">
                        </td>
                        <td>
                            <input type="text" v-model="ziduanData.sm">
                        </td>
                        <td>
                            <input type="text" v-model="ziduanData.zxjl">
                        </td>
                        <td>
                            <input type="text" v-model="ziduanData.bzxjl">
                        </td>
                        <td>
                            <input type="button" @click="insert()" value="新增"/>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <!-- 显示区域 -->
        <div class="zdtable">
            <table >
                <thead>
                <tr>
                    <th>字段序号</th>
                    <th>字段中文名称</th>
                    <th>字段英文名称</th>
                    <th>字段顺序</th>
                    <th>所属页签</th>
                    <th>显示类型</th>
                    <th>说明</th>
                    <th>注销记录</th>
                    <th>被注销记录</th>
                    <th>操作</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="zd in this.listData" :key="zd">
                    <td v-text="zd.zdxh"></td>
                    <td v-text="zd.zdzwmc"></td>
                    <td v-text="zd.zdywmc"></td>
                    <td v-text="zd.zdsx"></td>
                    <td v-text="zd.ssyq"></td>
                    <td v-text="zd.xslx"></td>
                    <td v-text="zd.sm"></td>
                    <td v-text="zd.zxjl"></td>
                    <td v-text="zd.bzxjl"></td>
                    <td>
                        <input type="button" @click="editZd(zd)" value="编辑"/>
                        <input type="button" @click="deleteZd(zd.zdxh)" value="删除"/>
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
        name: "ziduan",
        data() {
            return {
                zdzwmc: "",
                zdywmc: "",
                zdsx: "",
                ssyq: "",
                xslx: "",
                sm: "",
                zxjl: "",
                bzxjl: "",
                //接口返回参数
                listData: [],
                isShow: false,
                currentPage: 1,
                pageSize:10,
                pageTotal:1,
                ziduanData: {}
            };
        },
        mounted() {
            this.getAll();
        },
        created() {},
        methods: {
            getAll() {
                // 查询分页参数
                let  data = {
                    currentPage:this.currentPage,
                    pageSize:this.pageSize
                }
                let jsonParam=JSON.stringify(data);
                console.log(jsonParam)
                this.$http.post("/dtyq/ziduan/all", data).then((res) => {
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
                let ziduan = {
                    zdzwmc: this.zdzwmc,
                    zdywmc: this.zdywmc,
                    zdsx: this.zdsx,
                    ssyq: this.ssyq,
                    xslx: this.xslx,
                    sm: this.sm,
                    zxjl: this.zxjl,
                    bzxjl: this.bzxjl,
                };
                // 将数据置为空
                this.zdzwmc = "";
                this.zdywmc = "";
                this.zdsx = "";
                this.ssyq = "";
                this.xslx = "";
                this.sm = "";
                this.zxjl = "";
                this.bzxjl = "";
                this.$http.post("/dtyq/ziduan/save", ziduan).then((res) => {
                    console.log(res)
                    if (res !== null){
                        console.log(res+"==========")
                        alert("字段数据保存成功");
                        // 刷新listData集合
                        this.getAll();
                    }
                });
            },
            updateZd() {
                // 更新字段
                this.isShow = false;
                this.$http.post("/dtyq/ziduan/update", this.ziduanData)
                    .then((res) => {
                        if (res != null) {
                            alert("更新成功");
                            // 刷新listData集合
                            this.getAll();
                        }
                    });
                // 重置字段编辑内容
                this.ziduanData = {};
            },
            deleteZd(zdxh) {
                this.$http.delete("/dtyq/ziduan/delete/" + zdxh).then((res) => {
                    if (res !== null) {
                        console.log(res)
                        alert(res.msg);
                        // 刷新listData集合
                        this.getAll();
                    }
                });
            },
            editZd(zd) {
                console.log(zd);
                this.ziduanData = {
                    zdzwmc: this.zdzwmc,
                    zdywmc: this.zdywmc,
                    zdsx: this.zdsx,
                    ssyq: this.ssyq,
                    xslx: this.xslx,
                    sm: this.sm,
                    zxjl: this.zxjl,
                    bzxjl: this.bzxjl,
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
                this.$http.post("/dtyq/ziduan/all", data).then((res) => {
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
                    currentPage:this.currentPage -= 1,
                    pageSize:this.pageSize
                }
                if(this.currentPage === 0){
                    this.currentPage = 1;
                }
                if (data.currentPage === 0){
                    data.currentPage = 1;
                }
                this.$http.post("/dtyq/ziduan/all", data).then((res) => {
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

    .zdtable {
        text-align: center;
    }

    .table.zdtable table tr td a{
        color: #369;
        text-decoration: none;
    }

    .table .zdtable{
        padding: 20px;
    }

    .table .zdtable table{
        width: 100%;
        border: 1px solid #ccc;
        border-collapse: collapse;
    }

    .table .zdtable table tr td,.table .zdtable table tr th{
        padding: 10px;
        border: 1px solid #ccc;
        text-align: center;
        font-size: 14px;
        line-height: 14px;
    }

    .table .zdtable table tr td a{
        color: #369;
        text-decoration: none;
    }

    .table .zdtable table .firstCol{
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

    .table .zdtable input[type=button]{
        width: 70px;
        background-color: rgb(50,120,180);
        padding: 5px 20px;
        letter-spacing: 5px;
        color: #eee;
    }

    .zdtable.page input[type=button]{
        width: 80px;
        background-color: rgb(50,120,180);
        padding: 5px 20px;
        letter-spacing: 5px;
        color: #eee;
    }


</style>