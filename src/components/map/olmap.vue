<template>
	<div style="height: 100%; width: 100%;">
		<!-- <div id='building' ref="building" class="building">
			<a href="javascript:void(0)" ref="closer" onclick=" building.style.display = 'none'" id="popup-closer" class="ol-popup-closer"></a>
			<div id="context" ref="context" class="context">
				<v-card class="mx-auto" outlined>
					<v-row class="pa-0 ma-0">
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="登记代码" v-model='bdcdyh'></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="坐落" v-model='zl'></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="规划用途" v-model='ghyt'></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="建筑结构" v-model='jzjg'></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="均价" v-model='jj'></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="可售套数" v-model='ts'></bit-input>
						</v-col>
					</v-row>
				</v-card>
			</div>
		</div>
		<div id="map" ref="mapcc" class="map">

		</div> -->

	</div>
</template>

<script>
	// import 'ol/ol.css';
	// import 'ol-layerswitcher/src/ol-layerswitcher.css';
	// import Map from 'ol/Map';
	// import View from 'ol/View';
	// import OSM from 'ol/source/OSM';
	// import TileWMS from 'ol/source/TileWMS';
	// import {
	// 	Image as ImageLayer,
	// 	Tile as TileLayer,
	// 	Vector as VectorLayer
	// } from 'ol/layer';
	// import ImageWMS from 'ol/source/ImageWMS';
	// import LayerGroup from 'ol/layer/Group';
	// import Projection from 'ol/proj/Projection';
	// import {
	// 	defaults as defaultControls,
	// 	Control,
	// 	FullScreen,
	// 	MousePosition
	// } from 'ol/control';
	// import LayerSwitcher from 'ol-layerswitcher';
	// import VectorSource from 'ol/source/Vector';
	// import {
	// 	GeoJSON,
	// 	WFS
	// } from 'ol/format';
	// import EqualTo from 'ol/format/filter/EqualTo';
	// import Overlay from 'ol/Overlay';
	// import transform from 'ol/proj';
	// import $ from 'jquery';
	// import {
	// 	toStringHDMS
	// } from 'ol/coordinate';
	// import {
	// 	Stroke,
	// 	Style
	// } from 'ol/style';
	export default {
		data() {
			return {
				map: null,
				epsg: null,
				featureNS: 'www.bit-service.com',
				url: null,
				vectorSource: null,
				view: null,
				bdcdyh:null,
				zl:null,
				ghyt:null,
				jzjg:null,
				jj:null,
				ts:null
			};
		},
		props: {
			searchkey: { //楼栋不动产单元号
				type: String
			},
			searthType: { //0:为只查询单个楼栋信息，1为可查询任意楼栋信息。
				type: String
				
			},
			mapInitData: { //地图初始化信息:mapurl为地图服务地址。注意,要有域名，否则手机浏览器加载报安全错误，bbox地图边界，center地图中心点。zoom：地图放大倍数，projection：地图坐标系。
				type: Object,
				default: function() {
					var obj = {
						mapurl: 'http://yth.bit-service.com:30808/geoserver/yth/',
						bbox: [38509314.460998535, 3611883.798034668, 38555027.54803467, 3673803.7059936523],
						center: [38528321, 3640560],
						zoom: 10,
						projection: 'EPSG:900913'
					}
					return obj;
				}
			}
		},
		methods: {
			search: function() {
				var that = this;
				var featureRequest = new WFS().writeGetFeature({
					srsName: that.epsg, //坐标系统
					featureNS: that.featureNS, //命名空间 URI
					featurePrefix: 'yth', //工作区名称
					featureTypes: ['yth:zrz'], //查询图层，可以是同一个工作区下多个图层，逗号隔开
					outputFormat: 'application/json',
					filter: new EqualTo("LSZD", that.searchkey) //前者是属性名，后者是对应值
				});
				fetch(that.url + 'wfs', {
					method: 'POST',
					body: new XMLSerializer().serializeToString(featureRequest)
				}).then(function(response) {
					return response.json();
				}).then(function(json) {
					//console.log(json);
					var features = new GeoJSON().readFeatures(json);
					//console.log(features.length);
					that.vectorSource.refresh(); //清除上次查询
					if (features.length > 0) {
						that.vectorSource.addFeatures(features);
						that.view.fit(that.vectorSource.getExtent()); //缩放到查询出的feature
					}
				});
			},
			init() {
				var url = this.mapInitData.mapurl;
				var bbox = this.mapInitData.bbox;
				var center = this.mapInitData.center;
				var zoom = this.mapInitData.zoom;
				var projection = this.mapInitData.projection;
				this.url = url;
				this.epsg = projection;
				var layers = [{
					title: '行政区',
					layer: 'yth:xzq'
				}, {
					title: '地籍区',
					layer: 'yth:djq'
				}, {
					title: '地籍子区',
					layer: 'yth:djzq'
				}, {
					title: '宗地',
					layer: 'yth:zd'
				}, {
					title: '自然幢',
					layer: 'yth:zrz'
				}];
				var wmslayers = [];
				var searchlayer = null;
				for (var i = 0; i < layers.length; i++) {
					var imageWMS = new ImageLayer({
						extent: bbox,
						source: new ImageWMS({
							url: url + 'wms',
							params: {
								FORMAT: 'image/png',
								'VERSION': '1.1.1',
								'LAYERS': layers[i].layer,
								"exceptions": 'application/vnd.ogc.se_inimage'
							},
							ratio: 1,
							serverType: 'geoserver'
						})
					});
					if (layers[i].title == '自然幢') {
						searchlayer = imageWMS;
					}
					var lg = new LayerGroup({
						title: layers[i].title,
						layers: [imageWMS]
					});
					wmslayers.push(lg);
				}

				this.vectorSource = new VectorSource();

				var vector = new VectorLayer({
					source: this.vectorSource,
					style: new Style({
						stroke: new Stroke({
							color: 'rgba(0, 0, 255, 1.0)',
							width: 2
						})
					})
				});
				wmslayers.push(vector);
				var layerSwitcher = new LayerSwitcher();
				this.view = new View({
					projection: projection,
					center: center,
					zoom: zoom
				});
				var mymap = this.$refs.mapcc;
				var building = this.$refs.building;
				var context = this.$refs.context;
				this.map = new Map({
					layers: wmslayers,
					target: 'map',
					view: this.view
				});

				this.map.addControl(layerSwitcher);

				var that = this;
				if(this.searchkey){
					this.search();
				}
				this.map.on('click', function(evt) {
					building.style.display = 'none';
					//closer.blur();
					var coordinate = evt.coordinate;
					//console.log(coordinate);
					var rr = that.view.getResolution();
					//overlay.setPosition(coordinate);
					//console.log(rr);
					var surl = searchlayer.getSource().getFeatureInfoUrl(
						coordinate, rr, projection, {
							'INFO_FORMAT': 'text/javascript',
							format_options: 'callback: getJson'
						});
					//console.log(surl);
					$.ajax({
						type: "GET",
						url: surl,
						dataType: 'jsonp',
						jsonpCallback: 'getJson',
						contentType: 'application/x-www-form-urlencoded; charset=GBK',
						success: function(data) {
							if (data.features.length > 0) {
								var lszd = data.features[0].properties.LSZD;
								that.bdcdyh=lszd;
								if(that.searthType!='1'&&lszd!=that.searchkey){
									that.$message.warning('你无权查看该楼栋信息!')
									building.style.display = 'none';
								}else{
									//post查询信息并显示
									building.style.display = 'block';
								}
								
							}
						}
					})

				});
			},

		},
		mounted() {
			this.init();
		}
	}
</script>

<style scoped>

	.map {
		width: 100%;
		height: 100%;
	}

	.building {
		position: absolute;
		z-index: 100;
		width: 100%;
		height: 100%;
		background-color: #D1D4D6;
		display: none;
	}

	.ol-popup-closer {
		text-decoration: none;
		position: absolute;
		top: 6px;
		right: 6px;
	}

	.context {
		padding: 1.875rem 1.5rem;
	}

	.ol-popup-closer:after {
		content: "✖";
	}
</style>
