
//WarehouseQID
function selectWarehousesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let warehouse = jQuery('#SelectWarehouse').val();

    if (warehouse !== 'Load') {
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID 
    argument.push('');//WarehouseQID 
    argument.push('');//TypeQID 
    argument.push('');//ClassQID 
    argument.push('');//CategoryQID 
    argument.push('');//DegreeQID 
    argument.push('');//KeeperQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initWarehousesCommands(response.d);
                jQuery('#loadWarehouse').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectWarehouse", "after");
            }
        });


}

function initWarehousesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupwarehouseoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectWarehouse", "after");
        return;
    }

    let warehouseoption = '<optgroup id="optgroupwarehouseoptions" label="Warehouses List">\n';

    if (rows.iData.length === 0) {
        warehouseoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        warehouseoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    warehouseoption += '</optgroup>';
    jQuery('#SelectWarehouse').append(warehouseoption);
}


//KeeperQID
function selectKeepersCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let keeper = jQuery('#SelectKeeper').val();

    if (keeper !== 'Load') {
        return;
    }


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID   
    argument.push('');//ContactQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_Keepers_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initKeepersCommands(response.d);
                jQuery('#loadKeeper').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectKeeper", "after");
            }
        });


}

function initKeepersCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupkeeperoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectKeeper", "after");
        return;
    }
    
    let keeperoption = '<optgroup id="optgroupkeeperoptions" label="Keeper List">\n';

    if (rows.iData.length === 0) {
        keeperoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let KeeperNote = row["Note"];
        keeperoption += '<option value="' + iQID + '">' + KeeperNote + '</option>\n';
    }
    keeperoption += '</optgroup>';
    jQuery('#SelectKeeper').append(keeperoption);
}



