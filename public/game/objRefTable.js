const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.AJAX,
		C3.Plugins.Json,
		C3.Plugins.Button,
		C3.Plugins.Text,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.AJAX.Acts.SetTimeout,
		C3.Plugins.AJAX.Acts.SetUploadProgressEnabled,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Button.Cnds.OnClicked,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.System.Acts.SetVar,
		C3.Plugins.AJAX.Acts.SetHeader,
		C3.Plugins.AJAX.Acts.Post,
		C3.Plugins.System.Exps.urlencode,
		C3.Plugins.AJAX.Cnds.OnAnyComplete,
		C3.Plugins.Json.Acts.Parse,
		C3.Plugins.AJAX.Exps.LastData,
		C3.Plugins.System.Cnds.Compare,
		C3.Plugins.Json.Exps.Get,
		C3.Plugins.AJAX.Exps.Tag,
		C3.Plugins.Json.Cnds.ForEach,
		C3.Plugins.Text.Acts.AppendText,
		C3.Plugins.AJAX.Cnds.OnAnyError,
		C3.Plugins.Json.Cnds.OnParseError
	];
};
self.C3_JsPropNameTable = [
	{AJAX: 0},
	{ResponseJSON: 0},
	{AddPoints: 0},
	{NextLevel: 0},
	{AddCoin: 0},
	{SaveButton: 0},
	{LoadButton: 0},
	{SubmitButton: 0},
	{BoardButton: 0},
	{StatsText: 0},
	{StatusText: 0},
	{BoardText: 0},
	{API_URL: 0},
	{gameID: 0},
	{score: 0},
	{level: 0},
	{coins: 0},
	{busy: 0}
];

self.InstanceType = {
	AJAX: class extends self.IInstance {},
	ResponseJSON: class extends self.IJSONInstance {},
	AddPoints: class extends self.IButtonInstance {},
	NextLevel: class extends self.IButtonInstance {},
	AddCoin: class extends self.IButtonInstance {},
	SaveButton: class extends self.IButtonInstance {},
	LoadButton: class extends self.IButtonInstance {},
	SubmitButton: class extends self.IButtonInstance {},
	BoardButton: class extends self.IButtonInstance {},
	StatsText: class extends self.ITextInstance {},
	StatusText: class extends self.ITextInstance {},
	BoardText: class extends self.ITextInstance {}
}