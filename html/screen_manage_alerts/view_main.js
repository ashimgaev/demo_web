var artistAndSongsTable;
var sportsTable;
var selectedTile;
var currenMainModel;

function Start() {
	artistAndSongsTable = new ArtistAndSongsTable();
	sportsTable = new SportsTable();
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function ArtistAndSongsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ArtistAndSongsTableId");
	this.MAX_TILES_IN_ROW = 3;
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
		
		var removeBtn = document.createElement("button");
		removeBtn.className = "closeStyle";
		removeBtn.onclick = function (ev) {
			sendRemoveEvent(ItemAsset.id);
			ev.stopPropagation();
	    };
		td.appendChild(removeBtn);
		
		var pType = document.createElement("p");
		pType.innerHTML = ItemAsset.item.type;
		td.appendChild(pType);
		
		var pDesc = document.createElement("p");
		pDesc.innerHTML = ItemAsset.item.desc;
		td.appendChild(pDesc);
		
		var chBoxLabel = document.createElement("label");
		chBoxLabel.innerHTML = "enable";
		var chBox = document.createElement("input");
		chBox.type = "checkbox";
		chBox.checked = ItemAsset.enabled;
		chBox.id = ItemAsset.id;
		chBox.onchange = function (ev) {
			sendMainSelectEvent(chBox.id);
		};
		chBoxLabel.appendChild(chBox);
		td.appendChild(chBoxLabel);
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: alertsShowDetailsRequestUrl + td.id, favorites: ""};
			ev.dataTransfer.setData("text", JSON.stringify(obj));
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

function SportsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("SportsTableId");
	this.MAX_TILES_IN_ROW = 3;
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
		
		var removeBtn = document.createElement("button");
		removeBtn.className = "closeStyle";
		removeBtn.onclick = function (ev) {
			sendRemoveEvent(ItemAsset.id);
			ev.stopPropagation();
	    };
		td.appendChild(removeBtn);
		
		var pType = document.createElement("p");
		pType.innerHTML = ItemAsset.item.type;
		td.appendChild(pType);
		
		var pDesc = document.createElement("p");
		pDesc.innerHTML = ItemAsset.item.desc;
		td.appendChild(pDesc);
		
		var chBoxLabel = document.createElement("label");
		chBoxLabel.innerHTML = "enable";
		var chBox = document.createElement("input");
		chBox.type = "checkbox";
		chBox.checked = ItemAsset.enabled;
		chBox.id = ItemAsset.id;
		chBox.onchange = function (ev) {
			sendMainSelectEvent(chBox.id);
		};
		chBoxLabel.appendChild(chBox);
		td.appendChild(chBoxLabel);
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: alertsShowDetailsRequestUrl + td.id, favorites: ""};
			ev.dataTransfer.setData("text", JSON.stringify(obj));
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
		var artistAndSongsModel = getArtistAndSongsModel();
		artistAndSongsTable.clear("");
		
		if(artistAndSongsModel.items && artistAndSongsModel.items.length>0) {
			for (var i=0; i<artistAndSongsModel.items.length; i++) {
				artistAndSongsTable.addTile(artistAndSongsModel.items[i]);
			}
		} 
		else {
			artistAndSongsTable.clear("Empty list");
		}		
		
		// Build Teams
		var sportsModel = getSportsModel();
		sportsTable.clear("");
		
		if (sportsModel.async_status == 1) {
			if(sportsModel.items && sportsModel.items.length>0) {
				for (var i=0; i<sportsModel.items.length; i++) {
					sportsTable.addTile(sportsModel.items[i]);
				}
			} 
			else {
				sportsTable.clear("Empty list");
			}
		}
		else if (sportsModel.async_status == 2) {
			sportsTable.clear("Error");
		}		
		else {
			sportsTable.clear("Loading...");
		}
	}
}



