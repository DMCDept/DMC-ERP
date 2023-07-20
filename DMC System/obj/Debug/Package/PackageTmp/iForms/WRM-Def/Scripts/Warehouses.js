jQuery(window).ready(
    function () {
        InitWarehouse();
    }
);

//Save
function Warehouses_Save() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let iQID = $('#inputhiddenWarehouse').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');
    var metaDiv = jQuery('#DataTabStandardmeta');
    

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     3

    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     4

    let WarehouseQID = jQuery('#SelectWarehouse').val();
    argument.push(WarehouseQID); //WarehouseQID 5
    getWarehouseName(WarehouseQID);

    let TypeQID = jQuery('#SelectType').val();
    argument.push(TypeQID); //TypeQID 6
    getTypeDescription(TypeQID);

    let ClassQID = jQuery('#SelectClass').val();
    argument.push(ClassQID); //ClassQID 7
    getClassDescription(ClassQID);

    let CategoryQID = jQuery('#SelectCategory').val();
    argument.push(CategoryQID); //CategoryQID 8
    getCategoryDescription(CategoryQID);

    let DegreeQID = jQuery('#SelectDegree').val();
    argument.push(DegreeQID); //DegreeQID 9
    getDegreeDescription(DegreeQID);

    let KeeperQID = jQuery('#SelectKeeper').val();
    argument.push(KeeperQID); //KeeperQID 10
    getKeeperNote(KeeperQID);

    let Hight = jQuery('#inputHight').val();
    argument.push(Hight);//Hight    11

    let Width = jQuery('#inputWidth').val();
    argument.push(Width);//Width    12

    let Depth = jQuery('#inputDepth').val();
    argument.push(Depth);//Depth    13

    let MaxWeight = jQuery('#inputMaxWeight').val();
    argument.push(MaxWeight);//MaxWeight    14

    let IsStoped = '';
    if ($("#checkboxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);//IsStoped    15

    let Keywords = metaDiv.find('#inputKeywords').val();
    argument.push(Keywords);//Keywords    16

    let MetaTitle = metaDiv.find('#inputMetaTitle').val();
    argument.push(MetaTitle);//MetaTitle    17

    let MetaDescription = metaDiv.find('#inputMetaDescription').val();
    argument.push(MetaDescription);//MetaDescription    18

    let MetaTags = metaDiv.find('#inputMetaTags').val();
    argument.push(MetaTags);//MetaTags    19

    argument.push('');//iPath     20
    argument.push('');//iLevel     21
    argument.push('');//iSub     22
    

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Upd";
    }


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
               // saveTableLocalizations(response.d);
                if (iQID === '') ShowNewWarehouse(response.d);
                else UpdateWarehouseRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Warehouse Saved Successfully!', "Success", "#divWarehouses", "before");
                else AlertDissmissalText('Warehouse Updated Successfully!', "Success", "#divWarehouses", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });
}

//WarehouseQID
function getWarehouseName(WarehouseQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(WarehouseQID);//iQID 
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
                initWarehouseName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });


}

function initWarehouseName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var WarehouseQID = row["iQID"];
    var WarehouseQID_Name = row["Name"];

    $('#inputhiddenWarehouseName').val(WarehouseQID_Name);
}

//TypeQID
function getTypeDescription(TypeQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(TypeQID);//iQID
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
                initTypeDescription(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });


}

function initTypeDescription(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var TypeQID = row["iQID"];
    var TypeQID_Description = row["Description"];

    $('#inputhiddenTypeDescription').val(TypeQID_Description);
}

//ClassQID
function getClassDescription(ClassQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(ClassQID);//iQID 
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
                initClassDescription(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });


}

function initClassDescription(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ClassQID = row["iQID"];
    var ClassQID_Description = row["Description"];

    $('#inputhiddenClassDescription').val(ClassQID_Description);
}

//CategoryQID
function getCategoryDescription(CategoryQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(CategoryQID);//iQID 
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
                initCategoryDescription(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });


}

function initCategoryDescription(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CategoryQID = row["iQID"];
    var CategoryQID_Description = row["Description"];

    $('#inputhiddenCategoryDescription').val(CategoryQID_Description);
}

//DegreeQID
function getDegreeDescription(DegreeQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = []; 
    argument.push(DegreeQID);//iQID 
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
                initDegreeDescription(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });


}

function initDegreeDescription(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var DegreeQID = row["iQID"];
    var DegreeQID_Description = row["Description"];

    $('#inputhiddenDegreeDescription').val(DegreeQID_Description);
}

//KeeperQID
function getKeeperNote(KeeperQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(KeeperQID);//iQID 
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
                initKeeperNote(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });


}

function initKeeperNote(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var KeeperQID = row["iQID"];
    var KeeperQID_Note = row["Note"];

    $('#inputhiddeninitKeeperNote').val(KeeperQID_Note);
} 



function ShowNewWarehouse(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var WarehouseQID = row["WarehouseQID"];      
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var iLevel = row["iLevel"];
        
        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-WarehouseQID_NameField">' + WarehouseQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Warehouses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Warehouses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyWarehouses').prepend(newrowdetails);

}

function UpdateWarehouseRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    let iQID = row[0];

    $('#inputhiddenWarehouse').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];
    let WarehouseQID = row[5];
    let WarehouseQID_Name = $('#inputhiddenWarehouseName').val();
    let iLevel = row[21];
    
    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-WarehouseQID_NameField').text(WarehouseQID_Name);
    UpdRow.find('#' + iQID + '-iLevelField').text(iLevel);

}

function saveTableLocalizations(result) {
    var rows = JSON.parse(result);


    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var iQID = $('#inputhiddenWarehouse').val();

    var langArgu = [];

    let ObjectName = '[iWrm].[Warehouses]';
    langArgu.push(ObjectName);//iQID

    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        var langDivMeta = jQuery('#' + NodeName.toLowerCase() + 'MetaDataTab');

        var LangName = langDiv.find('#inputName').val();
        var LangDescription = langDiv.find('#textareaDescription').val();

        var LangKeywords = langDivMeta.find('#inputKeywords').val();
        var LangMetaDescription = langDivMeta.find('#textareaMetaDescription').val();
        var LangMetaTitle = langDivMeta.find('#inputMetaTitle').val();
        var LangMetaTags = langDivMeta.find('#inputMetaTags').val();

        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }

        if (LangDescription !== '') {
            Field = 'Description|' + LangDescription;
            langArgu.push(Field);
        }

        if (LangKeywords !== '') {
            Field = 'Keywords|' + LangKeywords;
            langArgu.push(Field);
        }
        if (LangMetaDescription !== '') {
            Field = 'MetaDescription|' + LangMetaDescription;
            langArgu.push(Field);
        }
        if (LangMetaTitle !== '') {
            Field = 'MetaTitle|' + LangMetaTitle;
            langArgu.push(Field);
        }
        if (LangMetaTags !== '') {
            Field = 'MetaTags|' + LangMetaTags;
            langArgu.push(Field);
        }

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
                let SaveResponse = response.d;
                if (SaveResponse.includes('0')) AlertDissmissalText('Warehouse Localizations Was Not Saved!', "Danger", "#divWarehouses", "before");
                else AlertDissmissalText('Warehouse Localizations Saved Successfully!', "Success", "#divWarehouses", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });
}

//Delete
function Warehouses_Delete() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    let iQID = $('#inputhiddenWarehouse').val();


    argument.push(iQID);//iQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Del";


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
                let SaveResponse = response.d;
                $('#inputhiddenWarehouse').val('');
                if (SaveResponse.includes('The DELETE statement conflicted'))
                {                   
                    AlertDissmissalText('Sorry You Cant Delete This Warehouse, it is Already Used!', "Danger", "#divWarehouses", "before");
                }
                else {                    
                    Warehouses_Qry('Search');
                    AlertDissmissalText('Warehouse Deleted Successfully!', "Warning", "#divWarehouses", "before");
                }
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });

}

function DeleteWarehouse(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenWarehouse').val(iQID);

}

//Qry
function Warehouses_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#WarehousesLoad").removeClass(["d-none"]);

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
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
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
                if (event === 'load') {
                    ShowLanguage(response.d);
                    ShowLanguageMeta(response.d);
                }
                ShowWarehouseResults(response.d);
                ShowWarehouse(response.d);
                $("#WarehousesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });


} 

function ShowWarehouseResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowWarehouse(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyWarehouses').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"]; 
        var iUID = row["iUID"];
        var Name = row["Name"];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var iLevel = row["iLevel"];
        

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-WarehouseQID_NameField">' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Warehouses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Warehouses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyWarehouses').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "after");
        return;
    }

    let inputlang = '';

    for (il = 0; il < rows.iDataLang.length; ++il) {
        let lang = '';
        let langContent = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        if (inputlang !== '')
            inputlang += ',';


        var langlink = '';
        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

        var langtab = '';
        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

        lang = lang + langlink;
        jQuery('#ulLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContent').append(langContent);
        inputlang += NodeName;
    }


    $('#inputhiddenLangs').val(inputlang);
    $("#langdefLbl").eq(0).addClass(["active"]);
    $("#DataTabStandard").addClass(["active"]);

}

function ShowLanguageMeta(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageListmeta = jQuery('#ulLanguagesmeta').html();
    var LanguageContentmeta = jQuery('#langtabContentmeta').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divWarehouses", "before");
        return;
    }

    for (il = 0; il < rows.iDataLang.length; ++il) {
        let langmeta = '';
        let langContentmeta = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        var langlinkmeta = '';
        langlinkmeta = LanguageListmeta.replace('>Standard<!----><', '>' + NativeName + '<');
        langlinkmeta = langlinkmeta.replace('"languageClassmeta"', '"' + Class + '"');
        langlinkmeta = langlinkmeta.replace('#DataTabStandardmeta', "#" + NodeName.toLowerCase() + 'MetaDataTab');

        var langtabmeta = '';
        langtabmeta = LanguageContentmeta.replace('id="DataTabStandardmeta"', 'id="' + NodeName.toLowerCase() + 'MetaDataTab"');

        langmeta = langmeta + langlinkmeta;
        jQuery('#ulLanguagesmeta').append(langmeta);

        langContentmeta = langContentmeta + langtabmeta;
        jQuery('#langtabContentmeta').append(langContentmeta);
    }

    $("#langdefLblmeta").eq(0).addClass(["active"]);
    $("#DataTabStandardmeta").addClass(["active"]);

}


//View
function Warehouses_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];


    argument.push(iQID);//iQID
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
                if (event === 'ViewCick') {
                    ViewWarehouse(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick') {
                    DeleteWarehouse(response.d);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouses", "before");
            }
        });
}

function ViewWarehouse(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Name = row["Name"];
    var Description = row["Description"];
    var WarehouseQID = row["WarehouseQID"];
    var TypeQID = row["TypeQID"];
    var ClassQID = row["ClassQID"];
    var CategoryQID = row["CategoryQID"];
    var DegreeQID = row["DegreeQID"];
    var KeeperQID = row["KeeperQID"];
    var Hight = row["Hight"];
    var Width = row["Width"];
    var Depth = row["Depth"];
    var MaxWeight = row["MaxWeight"];
    var IsStoped = row["IsStoped"];
    var Keywords = row["Keywords"];
    var MetaTitle = row["MetaTitle"];
    var MetaDescription = row["MetaDescription"];
    var MetaTags = row["MetaTags"];
    var iLevel = row["iLevel"];
    var iAccountQID = row["iAccountQID"];
    var WarehouseQID_Name = row["WarehouseQID_Name"];
    var TypeQID_Description = row["TypeQID_Description"];
    var ClassQID_Description = row["ClassQID_Description"];
    var CategoryQID_Description = row["CategoryQID_Description"];
    var DegreeQID_Description = row["DegreeQID_Description"];
    var KeeperQID_Note = row["KeeperQID_Note"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenWarehouse').val(iQID);
    $('#inputhiddenWarehouseName').val(WarehouseQID_Name);
    $('#inputhiddenTypeDescription').val(TypeQID_Description);
    $('#inputhiddenClassDescription').val(ClassQID_Description);
    $('#inputhiddenCategoryDescription').val(CategoryQID_Description);
    $('#inputhiddenDegreeDescription').val(DegreeQID_Description);
    $('#inputhiddeninitKeeperNote').val(KeeperQID_Note);
    

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');
    var metaDiv = jQuery('#DataTabStandardmeta');

    //basictab    
    basicDiv.find('#inputiUID').val(iUID);    
    basicDiv.find('#inputHight').val(Hight);    
    basicDiv.find('#inputWidth').val(Width);    
    basicDiv.find('#inputDepth').val(Depth);    
    basicDiv.find('#inputMaxWeight').val(MaxWeight); 

    if (IsStoped === true || IsStoped === 'True')
        $("#checkboxIsStoped").prop("checked", true);
    else
        $("#checkboxIsStoped").prop("checked", false);
        
    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#textareaDescription').val(Description);

    metaDiv.find('#inputKeywords').val(Keywords);
    metaDiv.find('#textareaMetaDescription').val(MetaDescription);
    metaDiv.find('#inputMetaTitle').val(MetaTitle);
    metaDiv.find('#inputMetaTags').val(MetaTags);
   
    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelWarehouseQID').text(WarehouseQID);
    jQuery('#labelTypeQID').text(TypeQID);
    jQuery('#labelClassQID').text(ClassQID);
    jQuery('#labelCategoryQID').text(CategoryQID);
    jQuery('#labelDegreeQID').text(DegreeQID);
    jQuery('#labelKeeperQID').text(KeeperQID);

    if (iLevel !== "1") {
        $("#SelectWarehouse").removeAttr("disabled");
    }

        
    //trackingtab
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var WarehouseQID = row["WarehouseQID"];
    var TypeQID = row["TypeQID"]; 
    var ClassQID = row["ClassQID"];
    var CategoryQID = row["CategoryQID"]; 
    var DegreeQID = row["DegreeQID"];
    var KeeperQID = row["KeeperQID"]; 

    var WarehouseQID_Name = row["WarehouseQID_Name"];
    var TypeQID_Description = row["TypeQID_Description"]; 
    var ClassQID_Description = row["ClassQID_Description"];
    var CategoryQID_Description = row["CategoryQID_Description"]; 
    var DegreeQID_Description = row["DegreeQID_Description"];
    var KeeperQID_Note = row["KeeperQID_Note"]; 

   
    let warehouseoption = '<optgroup id="optgroupSelectedwarehouseoptions" label="Selected Warehouse">\n';
    warehouseoption += '<option value="' + WarehouseQID + '">' + WarehouseQID_Name + '</option>\n';
    warehouseoption += '</optgroup>';
    jQuery('#SelectWarehouse').prepend(warehouseoption);
    jQuery('#SelectWarehouse').val(WarehouseQID);
    $("#SelectWarehouse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let typeoption = '<optgroup id="optgroupSelectedtypeoptions" label="Selected Type">\n';
    typeoption += '<option value="' + TypeQID + '">' + TypeQID_Description + '</option>\n';
    typeoption += '</optgroup>';
    jQuery('#SelectType').prepend(typeoption);
    jQuery('#SelectType').val(TypeQID);
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let classoption = '<optgroup id="optgroupSelectedclassoptions" label="Selected Class">\n';
    classoption += '<option value="' + ClassQID + '">' + ClassQID_Description + '</option>\n';
    classoption += '</optgroup>';
    jQuery('#SelectClass').prepend(classoption);
    jQuery('#SelectClass').val(ClassQID);
    $("#SelectClass").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });


    let categoryoption = '<optgroup id="optgroupSelectedcategoryoptions" label="Selected Category">\n';
    categoryoption += '<option value="' + CategoryQID + '">' + CategoryQID_Description + '</option>\n';
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').prepend(categoryoption);
    jQuery('#SelectCategory').val(CategoryQID);
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let degreeoption = '<optgroup id="optgroupSelecteddegreeoptions" label="Selected Degree">\n';
    degreeoption += '<option value="' + DegreeQID + '">' + DegreeQID_Description + '</option>\n';
    degreeoption += '</optgroup>';
    jQuery('#SelectDegree').prepend(degreeoption);
    jQuery('#SelectDegree').val(DegreeQID);
    $("#SelectDegree").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let keeperoption = '<optgroup id="optgroupSelectedkeeperoptions" label="Selected Keeper">\n';
    keeperoption += '<option value="' + KeeperQID + '">' + KeeperQID_Note + '</option>\n';
    keeperoption += '</optgroup>';
    jQuery('#SelectKeeper').prepend(keeperoption);
    jQuery('#SelectKeeper').val(KeeperQID);
    $("#SelectKeeper").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouses", "before");
        return;
    }

    let iQID = $('#inputhiddenWarehouse').val();
    let ObjectName = '[iWrm].[Warehouses]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');
        var langDivMeta = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'MetaDataTab');

        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);

        if (ColumnName === 'Description')
            langDiv.find('#textareaDescription').val(DataText);

        if (ColumnName === 'Keywords')
            langDivMeta.find('#inputKeywords').val(DataText);

        if (ColumnName === 'MetaDescription')
            langDivMeta.find('#textareaMetaDescription').val(DataText);

        if (ColumnName === 'MetaTitle')
            langDivMeta.find('#inputMetaTitle').val(DataText);

        if (ColumnName === 'MetaTags')
            langDivMeta.find('#inputMetaTags').val(DataText);

    }


}

//Clear
function clearForm() {
    $("#checkboxIsStoped").prop("checked", false);

    var basicDataDiv = jQuery('#basictab');
    basicDataDiv.find('#inputiUID').val("");
    basicDataDiv.find('#inputHight').val('');
    basicDataDiv.find('#inputWidth').val('');
    basicDataDiv.find('#inputDepth').val('');
    basicDataDiv.find('#inputMaxWeight').val(''); 

    jQuery('#SelectWarehouse').val('');
    $("#SelectWarehouse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedwarehouseoptions").remove();

    jQuery('#SelectType').val('');
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedtypeoptions").remove();

    jQuery('#SelectClass').val('');
    $("#SelectClass").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedclassoptions").remove();

    jQuery('#SelectCategory').val('');
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcategoryoptions").remove();

    jQuery('#SelectDegree').val('');
    $("#SelectDegree").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelecteddegreeoptions").remove();

    jQuery('#SelectKeeper').val('');
    $("#SelectKeeper").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedkeeperoptions").remove();

   
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");
    standardDiv.find('#textareaDescription').val("");

    var metaDiv = jQuery('#DataTabStandardmeta');
    metaDiv.find('#inputKeywords').val('');
    metaDiv.find('#textareaMetaDescription').val('');
    metaDiv.find('#inputMetaTitle').val('');
    metaDiv.find('#inputMetaTags').val('');


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputName').val('');
        langDiv.find('#textareaDescription').val('');
    }

    for (im = 0; im < LangRows.length; ++im) {

        var NodeNameMeta = LangRows[im];
        var langDivMeta = jQuery('#' + NodeNameMeta + 'MetaDataTab');
        langDivMeta.find('#inputKeywords').val('');
        langDivMeta.find('#inputMetaTitle').val('');
        langDivMeta.find('#inputMetaTags').val('');
        langDivMeta.find('#textareaMetaDescription').val('');
    } 
    $('#inputhiddenWarehouse').val('');
}

//init
function InitWarehouse() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                Warehouses_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

