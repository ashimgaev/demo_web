var resultsTable;
var selectedTile;
var currenMainModel;


function Start() {
	resultsTable = new ShowsTable();
	UpdateViewAction();
	checkUpdates();

}

function ShowsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ShowsTableId");
	this.MAX_TILES_IN_ROW = 4;
	this.mCols = 0;
	this.addTile = function(ShowAsset, htmlItem) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "ShowRowStyle";
		td.id = ShowAsset.id;
		td.innerHTML = ShowAsset.item.desc;
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: categoriesShowDetailsRequestUrl + td.id, favorites: categoriesAddToFavoritesRequestUrl + td.id, presets: categoriesAddToPresetsRequestUrl + td.id };
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(2, td.id);
	    };
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.clear = function(desc) {
		this.table.innerHTML = desc;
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
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time && newMainModel.type == 2)) {
		var viewModel = getViewModel();
		currenMainModel = newMainModel;
		resultsTable.clear("");
		if (viewModel.async_status == 1) {
			if(viewModel.items) {
				for (var i=0; i<viewModel.items.length; i++) {
					resultsTable.addTile(viewModel.items[i]);
				}
			} 
			else {
				resultsTable.clear("No data");
			}
		}
		else if (viewModel.async_status == 2) {
			resultsTable.clear("Error");
		}		
		else {
			resultsTable.clear("Loading...");
		}
	}
}



