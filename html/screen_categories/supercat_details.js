var catTable;
var selectedCatTile;
var currenMainModel;


function Start() {
	catTable = new CategoryTable();
	UpdateViewAction();
	checkUpdates();
}

function CategoryTable() {
	this.mCurTr = null;
	this.table = document.getElementById("CategoriesTableId");
	this.MAX_TILES_IN_ROW = 4;
	this.mCols = 0;
	this.addTile = function(Asset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "CategoryRowStyle";
		td.innerHTML = Asset.item.name;
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: categoriesShowDetailsRequestUrl + td.id, favorites: "" };
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		td.id = Asset.id;
		td.onclick = function () {
			if (selectedCatTile != null) {
				selectedCatTile.style.border = "";
			}
			selectedCatTile = td;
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
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time && newMainModel.type == 0)) {
		var viewModel = getViewModel();
		currenMainModel = newMainModel;
		catTable.clear();
		for (var i=0; i<viewModel.items.length; i++) {
			catTable.addTile(viewModel.items[i]);
		}
	}
}



