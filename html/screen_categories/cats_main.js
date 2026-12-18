var controlPannelTable;
var selectedSuperCatTile;
var currenMainModel;
var mainFrame;


function Start() {
	controlPannelTable = new ControlPannelTable();
	mainFrame = document.getElementById("MainFrameId");
	
	makeModel();
	checkUpdates();
}

function ControlPannelTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ControlPanelTableId");
	this.addTile = function(btn) {
		if (this.mCurTr == null) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
		}

		var td = document.createElement("td");
		td.className = "ControlPanelRowStyle";
		td.id = btn.id;
		td.innerHTML = btn.item.desc;
		td.unselectable = "on";
		
		if (btn.selected == true) {
			selectedSuperCatTile = td;
			td.style.border = "3px solid #0000FF";
		}
		
		td.onclick = function () {
			if (selectedSuperCatTile != null) {
				selectedSuperCatTile.style.border = "";
			}
			selectedSuperCatTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(1, td.id);
	    };
		this.mCurTr.appendChild(td);
	}
	
	this.clear = function() {
		this.table.innerHTML = "";
		this.mCurTr = null;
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
		// check active view type first
		if (currenMainModel == null || currenMainModel.type != newMainModel.type) {
			if (newMainModel.type == 0) {
				mainFrame.src = "supercat_details.html";
			}
			else if (newMainModel.type == 1) {
				mainFrame.src = "category_details_channels.html";
			}
			else if (newMainModel.type == 2) {
				mainFrame.src = "category_details_shows.html";
			}
			else if (newMainModel.type == 3) {
				mainFrame.src = "show_details_episodes.html";
			}
		}
		currenMainModel = newMainModel;
        
		var model = getViewModel();
		controlPannelTable.clear();
		for (var i=0; i<model.buttons.length; i++) {
			controlPannelTable.addTile(model.buttons[i]);
		}

	}
}



