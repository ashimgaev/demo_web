var searchResultsTable;
var searchFiltersTable;
var selectedTile;
var searchInput;
var currenMainModel;



function Start() {
	searchInput = document.getElementById("SearchInputId");
	searchResultsTable = new SearchResultsTable();
    searchFiltersTable = new SearchFiltersTable();
	UpdateViewAction();
	checkUpdates();
}

function onTextSearchButtonClick() {
	var searchTerm = searchInput.value;
	if (searchTerm != "" ) {
		sendSearchForTextRequest(searchTerm);
	}
}

function onVoiceSearchButtonClick() {
	sendSearchForVoiceRequest();
}

function SearchResultsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("SearchResultsTableId");
	this.MAX_TILES_IN_ROW = 1;
	this.mCols = 0;
	this.addTile = function(SearchAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.id = SearchAsset.id;
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: searchShowDetailsRequestUrl + td.id, favorites: searchAddToFavoritesRequestUrl + td.id, presets: searchAddToPresetsRequestUrl + td.id };
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.innerHTML = SearchAsset.item.desc;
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
	
	this.clear = function(msg) {
		this.table.innerHTML = msg;
		this.mCurTr = null;
		this.mCols = 0;
	}
}

function SearchFiltersTable() {
	this.mCurTr = null;
	this.table = document.getElementById("SearchFilterTableId");
	this.MAX_TILES_IN_ROW = 10;
	this.mCols = 0;
	this.addTile = function(SearchAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.id = SearchAsset.id;
		
		td.innerHTML = SearchAsset.item.displayName;
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(td.id);
	    };
        
        if(SearchAsset.isSelected == true) {
            selectedTile = td;
			td.style.border = "3px solid #0000FF";
        }
        
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.clear = function(msg) {
		this.table.innerHTML = msg;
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
		
        searchResultsTable.clear("");
        searchFiltersTable.clear("");
		
        var model = getSearchResultsModel();
		if (model.async_status == 1) {
			// Search Results
            if(model.items && model.items.length>0) {
				for (var i=0; i<model.items.length; i++) {
					searchResultsTable.addTile(model.items[i]);
				}
			} else {
				searchResultsTable.clear("Empty list");
			}
            
            // Search Filters
            if(model.filters.items && model.filters.items.length>0) {
				for (var i=0; i<model.filters.items.length; i++) {
					searchFiltersTable.addTile(model.filters.items[i]);
				}
			} else {
				searchResultsTable.clear("No filters");
			}
		}
		else if (model.async_status == 2) {
			searchResultsTable.clear("Error");
		}		
		else {
			if (model.isVoice == true) {
				searchResultsTable.clear(model.voiceState);
			} else {
				searchResultsTable.clear("Loading...");
			}
		}
	}
}



