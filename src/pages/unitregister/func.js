
async function func(data) {
    await this.$loading.show();
    let tempSelectList = this.$bit.storage.getItem("tempSelectList");
    await this.$http.get(`/sys/login/changeRoleType?grxh=${data}`, { bitload: false, }).then(async (res1) => {
        await this.$bit.storage.clear();
        await this.$bit.session.clear();
        await this.$bit.storage.setItem("isLogin", true);
        await this.$bit.storage.setItem("isToken", res1);
        if (tempSelectList) { await this.$bit.storage.setItem("tempSelectList", tempSelectList); }
        await this.$store.commit("isLogin", true);
        await this.$store.commit("isToken", res1);
        let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async (res) => {
                res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
                //存到vuex
                await this.$store.commit("userInfo/set", res);
                await this.$loading.hide();
                await this.$message.success("注册成功!");
                await this.$router.replace("/user/myunit");
            });
        }, 1000);
    }).catch(async (err) => {
        console.log(err)
            await this.$loading.hide();
            await this.$bit.storage.clear();
            await this.$bit.session.clear();
            if (tempSelectList) {
                this.$bit.storage.setItem("tempSelectList", tempSelectList);
            }
            await this.$confirm("注册失败,请重新登录.014MDX", [
                {
                    text: "知道了",
                    onPress: async () => {
                        await this.$router.replace("/login");
                    },
                },
            ]);
        });
}
export {
    func
}
