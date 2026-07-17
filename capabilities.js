module.exports= [
    {
	"browserName": "Chrome",
	"browserVersion": "146.0",
	"LT:Options": {
      'build': 'Playwright  Build',
      'name': 'Playwright  Test 1',
      'user': process.env.LT_USERNAME,
      'accessKey': process.env.LT_ACCESS_KEY,
	  "video": true,
	  "platform": "Windows 10",
      "screenshot": 'on',
	  "console": true
	}
}]