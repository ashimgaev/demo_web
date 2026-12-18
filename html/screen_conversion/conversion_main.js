var resultsTable;
var selectedTile;
var currenMainModel;

function Start() {
	resultsTable = new ResultsTable();
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function ResultsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ResultsTableId");
	this.MAX_TILES_IN_ROW = 1;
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
		td.innerHTML = ItemAsset.txt;
		
		td.unselectable = "on";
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
		var model = getResultsModel();
		currenMainModel = newMainModel;
		resultsTable.clear("");
		
		if (model.page.async_status == 1) {
			if(model.page.items) {
				for (var i=0; i<model.page.items.length; i++) {
					resultsTable.addTile(model.page.items[i]);
				}
			} 
			else {
				resultsTable.clear("No data");
			}
		}
		else if (model.page.async_status == 2) {
			resultsTable.clear("Error");
		}		
		else {
			resultsTable.clear("Loading...");
		}
	}
}



