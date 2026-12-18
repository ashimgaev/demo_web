var eventsTable;
var teamsTable;
var leaguesTable;
var selectedTile;
var currenMainModel;

function Start() {
	eventsTable = new EventsTable();
	teamsTable = new TeamsTable();
	leaguesTable = new LeaguesTable();
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function EventsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("EventsTableId");
	this.MAX_TILES_IN_ROW = 6;
	this.mCols = 0;
	this.addTile = function(ItemAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.id = ItemAsset.id;
		
		var division = document.createElement("p");
		division.innerHTML = ItemAsset.item.division_display;
		td.appendChild(division);
		
		var teams_line = document.createElement("p");
		teams_line.innerHTML = ItemAsset.item.home_team.name + "(H) - " + ItemAsset.item.away_team.name + "(A)";
		td.appendChild(teams_line);
		
		var score_line = document.createElement("p");
		score_line.innerHTML = ItemAsset.item.home_score + "(H) - " + ItemAsset.item.away_score + "(A)";
		td.appendChild(score_line);
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: sportsShowDetailsRequestUrl + td.id, favorites: "", index: td.id};
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(td.id);
	    };
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
		this.mCurTr = null;
		this.mCols = 0;
	}
}

function TeamsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("TeamsTableId");
	this.MAX_TILES_IN_ROW = 6;
	this.mCols = 0;
	this.addTile = function(ItemAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.id = ItemAsset.id;
		
		var division = document.createElement("p");
		division.innerHTML = ItemAsset.item.name;
		td.appendChild(division);
		
	
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: sportsShowDetailsRequestUrl + td.id, favorites: "", index: td.id, favorites: sportsAddToFavoritesRequestUrl + td.id, presets: sportsAddToPresetsRequestUrl + td.id};
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(td.id);
	    };
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
		this.mCurTr = null;
		this.mCols = 0;
	}
}

function LeaguesTable() {
	this.mCurTr = null;
	this.table = document.getElementById("LeaguesTableId");
	this.MAX_TILES_IN_ROW = 6;
	this.mCols = 0;
	this.addTile = function(ItemAsset, selectedId) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.id = ItemAsset.id;
		
		var division = document.createElement("p");
		division.innerHTML = ItemAsset.item.name;
		td.appendChild(division);
		
	
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: sportsShowDetailsRequestUrl + td.id, favorites: "", index: td.id};
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
				sendMainSelectEvent(td.id);
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(td.id);
	    };
		
		if (selectedId == ItemAsset.id) {
			td.style.border = "3px solid #0000FF";
		}
		
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
		this.mCurTr = null;
		this.mCols = 0;
	}
}

function checkUpdates() {
	setTimeout(
  () => {
    UpdateViewAction();
	checkUpdates();
  },
  1 * 1000
 );
}

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time)) {
		currenMainModel = newMainModel;
		
		// Build events
		var eventsModel = getEventsModel();
		eventsTable.clear("");
		
		if (eventsModel.async_status == 1) {
			if(eventsModel.items && eventsModel.items.length>0) {
				for (var i=0; i<eventsModel.items.length; i++) {
					eventsTable.addTile(eventsModel.items[i]);
				}
			} 
			else {
				eventsTable.clear("Empty list");
			}
		}
		else if (eventsModel.async_status == 2) {
			eventsTable.clear("Error");
		}		
		else {
			eventsTable.clear("Loading...");
		}
		
		// Build Teams
		var teamsModel = getTeamsModel();
		teamsTable.clear("");
		
		if (teamsModel.async_status == 1) {
			if(teamsModel.items && teamsModel.items.length>0) {
				for (var i=0; i<teamsModel.items.length; i++) {
					teamsTable.addTile(teamsModel.items[i]);
				}
			} 
			else {
				teamsTable.clear("Empty list");
			}
		}
		else if (teamsModel.async_status == 2) {
			teamsTable.clear("Error");
		}		
		else {
			teamsTable.clear("Loading...");
		}
		
		// Build Leagues
		var leaguesModel = getLeaguesModel();
		leaguesTable.clear("");
		
		if (leaguesModel.async_status == 1) {
			if(leaguesModel.items && leaguesModel.items.length>0) {
				for (var i=0; i<leaguesModel.items.length; i++) {
					leaguesTable.addTile(leaguesModel.items[i], leaguesModel.selectedId);
				}
			} 
			else {
				leaguesTable.clear("Empty list");
			}
		}
		else if (leaguesModel.async_status == 2) {
			leaguesTable.clear("Error");
		}		
		else {
			leaguesTable.clear("Loading...");
		}
	}
}



