var channelsTable;
var selectedTile;
var currenMainModel;


function Start() {
	channelsTable = new ChannelsTableTable();
	UpdateViewAction();
	checkUpdates();
}

function ChannelsTableTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ChannelsTableId");
	this.MAX_TILES_IN_ROW = 4;
	this.mCols = 0;
	this.addTile = function(ChannelAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "ChannelRowStyle";
		td.id = ChannelAsset.id;
		td.innerHTML = ChannelAsset.item.desc;
		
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
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time && newMainModel.type == 1)) {
		var viewModel = getViewModel();
		currenMainModel = newMainModel;
		channelsTable.clear();
		for (var i=0; i<viewModel.items.length; i++) {
			channelsTable.addTile(viewModel.items[i]);
		}
	}
}



