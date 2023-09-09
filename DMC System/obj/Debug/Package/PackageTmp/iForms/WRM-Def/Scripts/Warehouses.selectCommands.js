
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

//TypeQID
function selectTypesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let type = jQuery('#SelectType').val();

    if (type !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Types.asmx/iWrm_Warehouse_Types_Sp_Qry";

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
                initTypesCommands(response.d);
                jQuery('#loadType').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectType", "after");
            }
        });


}

function initTypesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgrouptypeoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
        return;
    }

    let typeoption = '<optgroup id="optgrouptypeoptions" label="Types List">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TypeDescription = row["Description"];
        typeoption += '<option value="' + iQID + '">' + TypeDescription + '</option>\n';
    }
    typeoption += '</optgroup>';
    jQuery('#SelectType').append(typeoption);
}

//ClassQID
function selectClassesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Class = jQuery('#SelectClass').val();

    if (Class !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Classes.asmx/iWrm_Warehouse_Classes_Sp_Qry";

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
                initClassesCommands(response.d);
                jQuery('#loadClass').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectClass", "after");
            }
        });


}

function initClassesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupclassoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectClass", "after");
        return;
    }
        
    let classoption = '<optgroup id="optgroupclassoptions" label="Classes List">\n';

    if (rows.iData.length === 0) {
        classoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ClassDescription = row["Description"];
        classoption += '<option value="' + iQID + '">' + ClassDescription + '</option>\n';
    }
    classoption += '</optgroup>';
    jQuery('#SelectClass').append(classoption);
}

//CategoryQID
function selectCategoriesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let category = jQuery('#SelectCategory').val();

    if (category !== 'Load') {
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
    argument.push('');//CategoryQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Categories.asmx/iWrm_Warehouse_Categories_Sp_Qry";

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
                initCategoriesCommands(response.d);
                jQuery('#loadCategory').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCategory", "after");
            }
        });


}

function initCategoriesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupcategoryoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCategory", "after");
        return;
    }

    let categoryoption = '<optgroup id="optgroupcategoryoptions" label="Categories List">\n';

    if (rows.iData.length === 0) {
        categoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CategoryDescription = row["Description"];
        categoryoption += '<option value="' + iQID + '">' + CategoryDescription + '</option>\n';
    }
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').append(categoryoption);
}

//DegreeQID
function selectDegreesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let degree = jQuery('#SelectDegree').val();

    if (degree !== 'Load') {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Degrees.asmx/iWrm_Warehouse_Degrees_Sp_Qry";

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
                initDegreesCommands(response.d);
                jQuery('#loadDegree').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDegree", "after");
            }
        });


}

function initDegreesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupdegreeoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDegree", "after");
        return;
    }

    let degreeoption = '<optgroup id="optgroupdegreeoptions" label="Degrees List">\n';

    if (rows.iData.length === 0) {
        degreeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let DegreeDescription = row["Description"];
        degreeoption += '<option value="' + iQID + '">' + DegreeDescription + '</option>\n';
    }
    degreeoption += '</optgroup>';
    jQuery('#SelectDegree').append(degreeoption);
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



