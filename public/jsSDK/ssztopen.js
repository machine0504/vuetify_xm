/*eslint-disable*/
function setupWebViewJavascriptBridge(callback) {
	var u = navigator.userAgent;
	var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1; //android终端
	if (isAndroid == true) {
		if (window.WebViewJavascriptBridge) {
			callback(WebViewJavascriptBridge)
		} else {
			document.addEventListener(
				'WebViewJavascriptBridgeReady',
				function() {
					callback(WebViewJavascriptBridge)
				},
				false
			);
		}
	} else {
		if (window.WebViewJavascriptBridge) {
		
			return callback(window.WebViewJavascriptBridge)
		
		}
		
		if (window.WVJBCallbacks) {
		
			return window.WVJBCallbacks.push(callback)
		
		}
		
		window.WVJBCallbacks = [callback]
		
		let WVJBIframe = document.createElement('iframe')
		
		WVJBIframe.style.display = 'none'
		
		WVJBIframe.src = 'https://__bridge_loaded__'
		
		document.documentElement.appendChild(WVJBIframe)
		
		setTimeout(() => {
		
			document.documentElement.removeChild(WVJBIframe)
		
		}, 0)
	}
	setupWebViewJavascriptBridge((bridge) => {
	    if (isAndroid) {
	        //初始化
	        bridge.init((message, responseCallback) => {
	            responseCallback();
	        });
	    }
	});

}

export default {

	callhandler(name, data, callback) {

		setupWebViewJavascriptBridge(function(bridge) {

			bridge.callHandler(name, data, callback)

		});

	},

	registerhandler(name, callback) {

		setupWebViewJavascriptBridge(function(bridge) {

			bridge.registerHandler(name, function(data, responseCallback) {

				callback(data, responseCallback);

			});

		});

	}

}
