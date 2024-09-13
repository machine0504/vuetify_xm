2023年12月7日 16:12:00
开发环境要求
Vue 2 (如果您是 Vue 2.6.x 及 以下版本，请下拉至“常见问题 8”进行相关环境配置，Vue 2.7 及 以上版本请忽略)
TypeScript (如果您是 js 版本，请下拉至“常见问题 5”进行 typescript 支持相关配置)
sass（sass-loader 版本 <= 10.1.1）
node（14.0.0 <= node 版本 <= 20.9.0, 推荐使用 Node.js 官方 LTS 版本 16.17.0）
npm（版本请与 node 版本匹配）
环境要求
node 16.17.0
vue-cli 5.0.8
sass-loader 10.1.1

npm install -g @vue/cli@5.0.8 sass sass-loader@10.1.1
npm i vue@2.7.9 vue-template-compiler@2.7.9

# macOS
npm i @tencentcloud/chat-uikit-vue2
mkdir -p ./src/TUIKit && rsync -av --exclude={'node_modules','package.json','excluded-list.txt'} ./node_modules/@tencentcloud/chat-uikit-vue2/ ./src/TUIKit
# windows
npm i @tencentcloud/chat-uikit-vue2
xcopy .\node_modules\@tencentcloud\chat-uikit-vue2 .\src\TUIKit /i /e /exclude:.\node_modules\@tencentcloud\chat-uikit-vue2\excluded-list.txt
