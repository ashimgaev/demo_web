var newMessagesTable;
var inboxTable;
var currenMainModel;

function Start() {
	inboxTable = new MessageTable("InboxTableId");
	newMessagesTable = new MessageTable("NewMessagesTableId");
	makeModel();
	UpdateViewAction();
	checkUpdates();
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

function MessageTable(tebleId) {
	this.mCurTr = null;
	this.table = document.getElementById(tebleId);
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
		
		var descLabel = document.createElement("p");
	    descLabel.innerHTML = ItemAsset.desc;
	    td.appendChild(descLabel);
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: messagesShowDetailsRequestUrl + ItemAsset.id};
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

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time)) {
		var model = getResultsModel();
		currenMainModel = newMainModel;
		inboxTable.clear("");
		newMessagesTable.clear("");
		
		// New message
		document.getElementById("NewMessagesTitleId").innerHTML = "New Message(total " + model.msgCount + ")";
		if(model.activeMessage) {
			newMessagesTable.addTile(model.activeMessage);
		}
		else {
			newMessagesTable.clear("No message");
		}
		
		// Inbox messages
		if(model.inboxMessages && model.inboxMessages.length>0) {
			for (var i=0; i<model.inboxMessages.length; i++) {
				inboxTable.addTile(model.inboxMessages[i]);
			} 
		}
		else {
			inboxTable.clear("Empty list");
		}
	}
}



