var recentsResultsTable;
var selectedTile;
var currenMainModel;

function onBasketClick(ev) {
  clearRecentsHistory();
}

function Start() {
	recentsResultsTable = new RecentsResultsTable();
	makeRecentsModel();
	UpdateViewAction();
	checkUpdates();
}

function RecentsResultsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("RecentsResultsTableId");
	this.MAX_TILES_IN_ROW = 1;
	this.mCols = 0;
	this.addTile = function(RecentsAsset, isLast) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.innerHTML = RecentsAsset.item.desc;
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: recentsShowDetailsRequestUrl + RecentsAsset.id, favorites: recentsAddToFavoritesRequestUrl + RecentsAsset.id, presets: recentsAddToPresetsRequestUrl + RecentsAsset.id };
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(RecentsAsset.id);
	    };
		this.mCurTr.appendChild(td);
		this.mCols++;
		
		// Add 'Remove All' button
		if (isLast == true) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			
			var removaAllRow = document.createElement("td");
			removaAllRow.className = "AssetRowStyle";
			var removeAllBtn = document.createElement("button");
			removeAllBtn.innerHTML = "Remove All";
			removeAllBtn.onclick = function (ev) {
				clearRecentsHistory();
			};
			removaAllRow.appendChild(removeAllBtn);
			
			this.mCurTr.appendChild(removaAllRow);
			this.mCols++;
		}
	}
	
	this.clear = function() {
		this.table.innerHTML = "";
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
		var model = getRecentsResultsModel();
		currenMainModel = newMainModel;
		recentsResultsTable.clear();
		
		if (model.async_status == 1) {
			if(model.items && model.items.length>0) {
				for (var i=0; i<model.items.length; i++) {
					var isLast = (i==model.items.length-1);
					recentsResultsTable.addTile(model.items[i], isLast);
				}
			} else {
				recentsResultsTable.table.innerHTML = "Empty list";
			}
		}
		else if (model.async_status == 2) {
			recentsResultsTable.table.innerHTML = "Error";
		}		
		else {
			recentsResultsTable.table.innerHTML = "Loading...";
		}
	}
}



