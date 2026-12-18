var avatarsList;
var resultsTable;
var selectedTile;
var currenMainModel;

/* Login Profile Dialog */
function showLoginDialog(ev) {  
    document.getElementById("loginDialogId").showModal();  
} 

function loginProfile(ev) {  
	var name = document.getElementById("LoginNameInputId").value;
	var pswd = document.getElementById("LoginPasswordInputId").value;
	sendLoginEvent(name, pswd);
	document.getElementById("loginDialogId").close();
} 

function loginDialogClose(ev) {  
    document.getElementById("loginDialogId").close();  
} 
/**********************************/

/* Create Profile Dialog */
function showCreateDialog(ev) {  
    document.getElementById("createDialogId").showModal();  
} 

function createProfile(ev) {  
	var name = document.getElementById("CreateNameInputId").value;
	var pswd = document.getElementById("CreatePasswordInputId").value;
	sendCreateEvent(name, pswd);
	document.getElementById("createDialogId").close();
} 

function createDialogClose(ev) {  
    document.getElementById("createDialogId").close();  
} 
/**********************************/

/* Update Profile Dialog */
function showUpdateDialog(index, name) {  
    var dialog = document.getElementById("updateDialogId");
	dialog.profile_index = index;
	document.getElementById("UpdateNameInputId").value = name;
    dialog.showModal();  
} 

function updateProfile(ev) {  
	var name = document.getElementById("UpdateNameInputId").value;
	var avatar = avatarsList.table.value;
	var dialog = document.getElementById("updateDialogId");
	sendUpdateEvent(dialog.profile_index, name, avatar);
	dialog.close();
} 

function updateDialogClose(ev) {  
    document.getElementById("updateDialogId").close();  
} 
/**********************************/

function Start() {
	resultsTable = new ResultsTable();
	avatarsList = new AvatarsList();
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function ResultsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ResultsTableId");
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
		
		var logoutBtn = document.createElement("button");
		logoutBtn.innerHTML = "Logout";
		logoutBtn.onclick = function (ev) {
			sendLogoutEvent(ItemAsset.id);
			ev.stopPropagation();
	    };
		td.appendChild(logoutBtn);
		
		var updateBtn = document.createElement("button");
		updateBtn.innerHTML = "Update";
		updateBtn.onclick = function (ev) {
			showUpdateDialog(ItemAsset.id, ItemAsset.item.name);
			ev.stopPropagation();
	    };
		td.appendChild(updateBtn);
		
		var nameLabel = document.createElement("p");
		nameLabel.innerHTML = "Name: " + ItemAsset.item.name;
		td.appendChild(nameLabel);
		var gupLabel = document.createElement("p");
		gupLabel.innerHTML = "GUP: " + ItemAsset.item.gup;
		td.appendChild(gupLabel);
		var isDefaultLabel = document.createElement("p");
		isDefaultLabel.innerHTML = "isDefault: " + ItemAsset.item.isDefault;
		td.appendChild(isDefaultLabel);
		
		if (ItemAsset.item.isActive == 1) {
			td.style.border = "3px solid #0000FF";
		}
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: profilesShowDetailsRequestUrl + ItemAsset.id, favorites: "", index: ItemAsset.id};
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(ItemAsset.id);
	    };
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.buildActiveProfile = function(mainModel) {
		let td = document.getElementById("ActiveProfileRowId");
		if(mainModel.activeProfile.async_status == 1) {
			td.className = "AssetRowStyle";
			td.innerHTML = "";
			
			let ItemAsset = mainModel.activeProfile.item;

			var nameLabel = document.createElement("p");
			nameLabel.innerHTML = "Name: " + ItemAsset.name;
			td.appendChild(nameLabel);
			var gupLabel = document.createElement("p");
			gupLabel.innerHTML = "GUP: " + ItemAsset.gup;
			td.appendChild(gupLabel);
			
			td.unselectable = "on";
			td.draggable=true;
			let assetId = mainModel.activeProfile.id;
			td.ondragstart = function (ev) {
				var obj = {details: profilesShowDetailsRequestUrl + assetId, favorites: "", index: assetId};
				ev.dataTransfer.setData("text", JSON.stringify(obj));
			};
		} 
		else if(mainModel.activeProfile.async_status == 2) {
			td.innerHTML.innerHTML = "InProgress";
		}
		else {
			td.innerHTML.innerHTML = "Error";
		}
	}
	
 	this.clear = function(txt) {
 		this.table.innerHTML = txt;
		this.mCurTr = null;
		this.mCols = 0;
 	}
}

function AvatarsList() {
	this.table = document.getElementById("AvatarsInputId");
	this.addOption = function(ItemAsset) {
		var opt = document.createElement("option");
		opt.value = ItemAsset.id;
		opt.innerHTML = ItemAsset.id;
		this.table.appendChild(opt);
	}
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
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
		
		// Profiles
		if (model.profiles.async_status == 1) {
			if(model.profiles.items) {
				for (var i=0; i<model.profiles.items.length; i++) {
					resultsTable.addTile(model.profiles.items[i]);
				}
			} 
			else {
				resultsTable.clear("No data");
			}
		}
		else if (model.profiles.async_status == 2) {
			resultsTable.clear("Error");
		}		
		else {
			resultsTable.clear("Loading...");
		}
		
		// Avatars
		if (model.avatars.async_status == 1) {
			avatarsList.clear();
			if(model.avatars.items) {
				for (var i=0; i<model.avatars.items.length; i++) {
					avatarsList.addOption(model.avatars.items[i]);
				}
			}
		}
		else if (model.avatars.async_status == 2) {
			avatarsList.clear();
		}		
		else {
			avatarsList.clear();
		}
		
		// Active profile
		resultsTable.buildActiveProfile(model);
	}
}



