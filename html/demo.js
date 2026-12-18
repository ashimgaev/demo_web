var mainFrame;
var itemDetailsFrame;
var mainModel;
var itemDetailsMainModel;
var fault_lud = 0;
var svc_events_lud = 0;
var svc_states_lud = 0;
var demo_logs_lud = 0;
var heart_beat_lud = 0;

var eventsListModel;
var eventsListFiler;

function sendActionEvent(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}

function allowDrop(ev) {
  ev.preventDefault();
}

function onDetailsDrop(ev) {
  ev.preventDefault();
  var data = JSON.parse(ev.dataTransfer.getData("text"));
  var url = data.details;
  sendActionEvent(url);
}

function onFavoritesDrop(ev) {
  ev.preventDefault();
  var data = JSON.parse(ev.dataTransfer.getData("text"));
  var url = data.favorites;
  sendActionEvent(url);
}

function StartMain() {
	mainFrame = document.getElementById("MainFrameId");
	itemDetailsFrame = document.getElementById("ItemDetailsFrameId");
	document.getElementById("PalFrameId").src = "screen_pal/view_main.html";
	document.getElementById("MessagesFrameId").src = "screen_messages/view_main.html";
	document.getElementById("DynamicScreensFrameId").src = "screen_dynamic_screens/view_main.html";
	document.getElementById("OpenNplButtonId").click();
	
	var EventsInputFilter = document.getElementById("EventsFilterInputId");
	EventsInputFilter.oninput = function (e) {
		eventsListFiler = EventsInputFilter.value.toLowerCase();
		builFilteredEventsView();
	};
	checkUpdates();
}

function selectActiveScreen(evt, tabLinkId) {
	var i, tablinks;

	itemDetailsFrame.src = "screen_item_details/empty_presenter.html";

	// Get all elements with class="tablinks" and remove the class "active"
	tablinks = document.getElementsByClassName("tablinks");
	for (i = 0; i < tablinks.length; i++) {
		tablinks[i].className = tablinks[i].className.replace(" active", "");
	}

	// Show the current tab, and add an "active" class to the button that opened the tab
	document.getElementById(tabLinkId).style.display = "block";
	evt.currentTarget.className += " active";
	
	if (tabLinkId == "OpenNplButtonId") {
		setActiveScreen("npl");
		mainFrame.src = "screen_npl/view_main.html";
	}
	else if (tabLinkId == "OpenCategoriesButtonId") {
		setActiveScreen("categories");
		mainFrame.src = "screen_categories/view_main.html";
	}
	else if (tabLinkId == "OpenSearchButtonId") {
		setActiveScreen("search");
		mainFrame.src = "screen_search/view_main.html";
	}
	else if (tabLinkId == "OpenRecentsButtonId") {
		setActiveScreen("recents");
		mainFrame.src = "screen_recents/view_main.html";
	}
	else if (tabLinkId == "OpenLinearTunerButtonId") {
		setActiveScreen("lineartuner");
		mainFrame.src = "screen_linear_tuner/view_main.html";
	}
	else if (tabLinkId == "OpenArtistChannelsButtonId") {
		setActiveScreen("artistchannels");
		mainFrame.src = "screen_artist_channels/view_main.html";
	}
	else if (tabLinkId == "OpenFavoritesButtonId") {
		setActiveScreen("favorites");
		mainFrame.src = "screen_favorites/view_main.html";
	}
	else if (tabLinkId == "OpenProfilesButtonId") {
		setActiveScreen("profiles");
		mainFrame.src = "screen_profiles/view_main.html";
	}
	else if (tabLinkId == "OpenRecommenderButtonId") {
		setActiveScreen("recommender");
		mainFrame.src = "screen_recommender/view_main.html";
	}
	else if (tabLinkId == "OpenConversionButtonId") {
		setActiveScreen("conversion");
		mainFrame.src = "screen_conversion/view_main.html";
	}
	else if (tabLinkId == "OpenSettingsButtonId") {
		setActiveScreen("settings");
		mainFrame.src = "screen_settings/view_main.html";
	}
	else if (tabLinkId == "OpenSportsButtonId") {
		setActiveScreen("sports");
		mainFrame.src = "screen_sports/view_main.html";
	}
	else if (tabLinkId == "OpenOtherButtonId") {
		setActiveScreen("other");
		mainFrame.src = "screen_other/view_main.html";
	}
	else if (tabLinkId == "OpenManageAlertsButtonId") {
		setActiveScreen("alerts");
		mainFrame.src = "screen_manage_alerts/view_main.html";
	}
	else if (tabLinkId == "OpenAccountSettingsButtonId") {
		setActiveScreen("accountsettings");
		mainFrame.src = "screen_account_settings_screens/view_main.html";
	}
}

function checkUpdates() {
	setTimeout(
  () => {
	var oldModel = mainModel;
	mainModel = getMainViewModel();
    UpdateDetailsView();
	UpdateFaultsView(oldModel, mainModel);
	UpdateEventsView(oldModel, mainModel);
	UpdateStatesView(oldModel, mainModel);
	UpdateDemoLogsView(oldModel, mainModel);
	UpdateHeartBeat();
	checkUpdates();
  },
  1 * 1000
 );
}

function UpdateDetailsView() {
	var newMainModel = getDetailsViewModel();
	if (itemDetailsMainModel == null || (newMainModel != null && newMainModel.last_time != itemDetailsMainModel.last_time)) {
		itemDetailsMainModel = newMainModel;
		if (newMainModel.type == 1) {
			itemDetailsFrame.src = "screen_item_details/live_channel_presenter.html";
		}
		else if (newMainModel.type == 2) {
			itemDetailsFrame.src = "screen_item_details/category_presenter.html";
		}
		else if (newMainModel.type == 3) {
			itemDetailsFrame.src = "screen_item_details/show_presenter.html";
		}
		else if (newMainModel.type == 4) {
			itemDetailsFrame.src = "screen_item_details/episode_presenter.html";
		}
		else if (newMainModel.type == 5 || newMainModel.type == 6) {
			itemDetailsFrame.src = "screen_item_details/artist_channel_presenter.html";
		}
		else if (newMainModel.type == 7) {
			itemDetailsFrame.src = "screen_item_details/profile_presenter.html";
		}
		else if (newMainModel.type == 8) {
			itemDetailsFrame.src = "screen_item_details/sports_team_presenter.html";
		}
		else if (newMainModel.type == 9) {
			itemDetailsFrame.src = "screen_item_details/sports_league_presenter.html";
		}
		else if (newMainModel.type == 10) {
			itemDetailsFrame.src = "screen_item_details/sports_event_presenter.html";
		}
		else if (newMainModel.type == 11) {
			itemDetailsFrame.src = "screen_item_details/screen_field_presenter.html";
		}
		else if (newMainModel.type == 12) {
			itemDetailsFrame.src = "screen_item_details/user_message_presenter.html";
		}
		else if (newMainModel.type == 13) {
			itemDetailsFrame.src = "screen_item_details/super_category_presenter.html";
		}
		else {
			itemDetailsFrame.src = "screen_item_details/empty_presenter.html";
		}
	}
}

function UpdateFaultsView(oldModel, newModel) {
	if (fault_lud == 0 || (newModel != null && newModel.faults_lud != fault_lud)) {
		var viewModel = getFaultsViewModel();
		fault_lud = newModel.faults_lud;
		var targetVew = document.getElementById("FaultsInputId");
		var str = "";
		for (var i=0; i<viewModel.items.length; i++) {
			str = str + viewModel.items[i] + "\n";
		}
		targetVew.value = str;
		// Auto scroll
		if(targetVew.selectionStart == targetVew.selectionEnd) {
			targetVew.scrollTop = targetVew.scrollHeight;
	    }
	}
}

function builFilteredEventsView() {
	var targetVew = document.getElementById("SvcEventsInputId");
	var str = "";
	for (var i=0; i<eventsListModel.items.length; i++) {
		if(eventsListFiler != null && eventsListFiler != "") {
			if(eventsListModel.items[i].toLowerCase().includes(eventsListFiler)) {
				str = str + eventsListModel.items[i] + "\n";
			}
		} 
		else {
			str = str + eventsListModel.items[i] + "\n";
		}
	}
	targetVew.value = str;
	// Auto scroll
	if(targetVew.selectionStart == targetVew.selectionEnd) {
		targetVew.scrollTop = targetVew.scrollHeight;
	}
}

function UpdateEventsView(oldModel, newModel) {
	if (svc_events_lud == 0 || (newModel != null && newModel.svc_events_lud != svc_events_lud)) {
		var viewModel = getSvcEventsViewModel();
		eventsListModel = viewModel;
		svc_events_lud = newModel.svc_events_lud;
		builFilteredEventsView();
	}
}

function UpdateStatesView(oldModel, newModel) {
	if (svc_states_lud == 0 || (newModel != null && newModel.svc_states_lud != svc_states_lud)) {
		var viewModel = getSvcStatesViewModel();
		svc_states_lud = newModel.svc_states_lud;
		var targetVew = document.getElementById("SvcStatesInputId");
		var str = "";
		for (var i=0; i<viewModel.items.length; i++) {
			str = str + viewModel.items[i] + "\n";
		}
		targetVew.value = str;
		
		// Auto scroll
		if(targetVew.selectionStart == targetVew.selectionEnd) {
			targetVew.scrollTop = targetVew.scrollHeight;
	    }
	}
}

function UpdateDemoLogsView(oldModel, newModel) {
	if (demo_logs_lud == 0 || (newModel != null && newModel.demo_logs_lud != demo_logs_lud)) {
		var viewModel = getDemoLogsViewModel();
		demo_logs_lud = newModel.demo_logs_lud;
		var targetVew = document.getElementById("LoggerInputId");
		var str = "";
		for (var i=0; i<viewModel.items.length; i++) {
			str = str + viewModel.items[i] + "\n";
		}
		targetVew.value = str;
		
		// Auto scroll
		if(targetVew.selectionStart == targetVew.selectionEnd) {
			targetVew.scrollTop = targetVew.scrollHeight;
	    }
	}
}

function UpdateHeartBeat() {
	updateHeartBeatViewModel();
	var viewModel = getHeartBeatViewModel();
	var cachedVal = heart_beat_lud;
	heart_beat_lud = viewModel.lud;
	var targetVew = document.getElementById("HeartBeatLabelId");
	targetVew.innerHTML = "System HeartBeat: " + heart_beat_lud;
}