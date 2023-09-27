jQuery(window).ready(
    function () {
        InitWarehouse_Categories();
    }
);

//Save
function Warehouse_Categories_Save() {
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

    let iQID = $('#inputhiddenWarehouse_Categories').val();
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
              
    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     3

    let CategoryQID = jQuery('#SelectCategory').val();
    argument.push(CategoryQID); //CategoryQID 4
    getCategoryDescription(CategoryQID);

    argument.push('');//ImageUrl    5

    var FullDescription = standardDiv.find('#textareaFullDescription').val();
    argument.push(FullDescription);//FullDescription     6
       

    let Keywords = metaDiv.find('#inputKeywords').val();
    argument.push(Keywords);//Keywords    7

    var MetaDescription = metaDiv.find('#textareaMetaDescription').val();
    argument.push(MetaDescription);//MetaDescription     8

    let MetaTitle = metaDiv.find('#inputMetaTitle').val();
    argument.push(MetaTitle);//MetaTitle    9

    let MetaTags = metaDiv.find('#inputMetaTags').val();
    argument.push(MetaTags);//MetaTags    10

    argument.push('');//iLevel     11
    argument.push('');//iSub     12
    argument.push('');//iPath     13

    argument.push('');//iModify     14

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Warehouse_Categories.asmx/iWrm_Warehouse_Categories_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Warehouse_Categories.asmx/iWrm_Warehouse_Categories_Sp_Upd";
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
                if (iQID === '') ShowNewWarehouse_Categories(response.d);
                else UpdateWarehouse_CategoriesRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Warehouse Category Saved Successfully!', "Success", "#divWarehouse_Categories", "before");
                else AlertDissmissalText('Warehouse Category Updated Successfully!', "Success", "#divWarehouse_Categories", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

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
                initCategoryDescription(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Categories", "before");
            }
        });


}

function initCategoryDescription(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Categories", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CategoryQID = row["iQID"];
    var CategoryQID_Description = row["CategoryQID_Description"];

    $('#inputhiddenCategoryQID_Description').val(CategoryQID_Description);
}

function ShowNewWarehouse_Categories(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Description = row["Description"];
        var CategoryQID = row["CategoryQID"];
        var iLevel = row["iLevel"];
       var CategoryQID_Description = row["CategoryQID_Description"];
        
        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        //newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-CategoryQID_DescriptionField">' + CategoryQID_Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Warehouse_Categories_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Warehouse_Categories_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyWarehouse_Categories').prepend(newrowdetails);

}

function UpdateWarehouse_CategoriesRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenWarehouse_Categories').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var iUID = row[2];
    let Description = row[3];
    let CategoryQID = row[4];
    let CategoryQID_Description = $('#inputhiddenCategoryQID_Description').val();
    let iLevel = row[11];
        

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
   // UpdRow.find('#' + iQID + '-DescriptionField').text(Description);
    UpdRow.find('#' + iQID + '-CategoryQID_DescriptionField').text(CategoryQID_Description);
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


    var iQID = $('#inputhiddenWarehouse_Categories').val();


    var langArgu = [];

    let ObjectName = '[iWrm].[Warehouse_Categories]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        var langDivMeta = jQuery('#' + NodeName.toLowerCase() + 'MetaDataTab');

        var LangDescription = langDiv.find('#textareaDescription').val();
        var LangFullDescription = langDiv.find('#textareaFullDescription').val();

        var LangKeywords = langDivMeta.find('#inputKeywords').val();
        var LangMetaDescription = langDivMeta.find('#textareaMetaDescription').val();
        var LangMetaTitle = langDivMeta.find('#inputMetaTitle').val();
        var LangMetaTags = langDivMeta.find('#inputMetaTags').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangDescription !== '') {
            Field = 'Description|' + LangDescription;
            langArgu.push(Field);
        }
        if (LangFullDescription !== '') {
            Field = 'FullDescription|' + LangFullDescription;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Warehouse Category Localizations Was Not Saved!', "Danger", "#divWarehouse_Categories", "before");
                else AlertDissmissalText('Warehouse Category Localizations Saved Successfully!', "Success", "#divWarehouse_Categories", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Categories", "before");
            }
        });
}

//Delete
function Warehouse_Categories_Delete() {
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


    iQID = $('#inputhiddenWarehouse_Categories').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Warehouse_Categories.asmx/iWrm_Warehouse_Categories_Sp_Del";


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
                $('#inputhiddenWarehouse_Categories').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Warehouse Category, it is Already Used!', "Danger", "#divWarehouse_Categories", "before");
                else {
                    Warehouse_Categories_Qry('Search');
                    AlertDissmissalText('Warehouse Category Deleted Successfully!', "Warning", "#divWarehouse_Categories", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Categories", "before");
            }
        });

}

function DeleteWarehouse_Categories(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Categories", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenWarehouse_Categories').val(iQID);

}

//Qry
function Warehouse_Categories_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Warehouse_CategoriesLoad").removeClass(["d-none"]);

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
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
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
                if (event === 'load') {
                    ShowLanguage(response.d);
                    ShowLanguageMeta(response.d);  
                }
                ShowWarehouse_CategoriesResults(response.d);
                ShowWarehouse_Categories(response.d);
                $("#Warehouse_CategoriesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Categories", "before");
            }
        });


}

function ShowWarehouse_CategoriesResults(result) {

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
        AlertDissmissalText(msg, cls, "#divWarehouse_Categories", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowWarehouse_Categories(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyWarehouse_Categories').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Categories", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    if (rows.iData.length !== 0) {
        $("#SelectCategory").removeAttr("disabled");
    }

    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
       var Description = row["Description"];
        var CategoryQID = row["CategoryQID"];
        var iLevel = row["iLevel"];
      var CategoryQID_Description = row["CategoryQID_Description"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
       // rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CategoryQID_DescriptionField">' + CategoryQID_Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iLevelField">' + iLevel + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Warehouse_Categories_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Warehouse_Categories_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyWarehouse_Categories').append(rowdetails);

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
function Warehouse_Categories_View(event, iQID) {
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
                if (event === 'ViewCick') {
                    ViewWarehouse_Categories(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteWarehouse_Categories(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divWarehouse_Categories", "before");
            }
        });


}

function ViewWarehouse_Categories(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Categories", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Description = row["Description"];
    var CategoryQID = row["CategoryQID"];
    var ImageUrl = row["ImageUrl"];
    var FullDescription = row["FullDescription"];
    var Keywords = row["Keywords"];
    var MetaDescription = row["MetaDescription"];
    var MetaTitle = row["MetaTitle"];
    var MetaTags = row["MetaTags"];
    var iLevel = row["iLevel"];
    var iAccountQID = row["iAccountQID"];
    var CategoryQID_Description = row["CategoryQID_Description"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenWarehouse_Categories').val(iQID);
    $('#inputhiddenCategoryQID_Description').val(CategoryQID_Description);

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');
    var metaDiv = jQuery('#DataTabStandardmeta');

    //basictab    
    basicDiv.find('#inputiUID').val(iUID);
    standardDiv.find('#textareaDescription').val(Description);
    standardDiv.find('#textareaFullDescription').val(FullDescription);
   
    metaDiv.find('#inputKeywords').val(Keywords);
    metaDiv.find('#textareaMetaDescription').val(MetaDescription);
    metaDiv.find('#inputMetaTitle').val(MetaTitle);
    metaDiv.find('#inputMetaTags').val(MetaTags);

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelCategoryQID').text(CategoryQID);

    if (iLevel !== "1") {
        $("#SelectCategory").removeAttr("disabled");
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
        AlertDissmissalText(msg, cls, "#divWarehouse_Categories", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CategoryQID = row["CategoryQID"];
    var CategoryQID_Description = row["CategoryQID_Description"];

    let categoryoption = '<optgroup id="optgroupSelectedcategoryoptions" label="Selected Category">\n';
    categoryoption += '<option value="' + CategoryQID + '">' + CategoryQID_Description + '</option>\n';
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').prepend(categoryoption);
    jQuery('#SelectCategory').val(CategoryQID);
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divWarehouse_Categories", "before");
        return;
    }

    let iQID = $('#inputhiddenWarehouse_Categories').val();
    let ObjectName = '[iWrm].[Warehouse_Categories]';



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



        if (ColumnName === 'Description')
            langDiv.find('#textareaDescription').val(DataText);

        if (ColumnName === 'FullDescription')
            langDiv.find('#textareaFullDescription').val(DataText);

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
    jQuery('#inputiUID').val("");    
    
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaDescription').val("");
    standardDiv.find('#textareaFullDescription').val("");

    jQuery('#SelectCategory').val('');
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedcategoryoptions").remove();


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
        langDiv.find('#textareaDescription').val('');
        langDiv.find('#textareaFullDescription').val('');
    }

    for (im = 0; im < LangRows.length; ++im) {

        var NodeNameMeta = LangRows[im];
        var langDivMeta = jQuery('#' + NodeNameMeta + 'MetaDataTab');
        langDivMeta.find('#inputKeywords').val('');
        langDivMeta.find('#inputMetaTitle').val('');
        langDivMeta.find('#inputMetaTags').val('');
        langDivMeta.find('#textareaMetaDescription').val('');
    }  

    $('#inputhiddenWarehouse_Categories').val('');
}

//init
function InitWarehouse_Categories() {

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
                Warehouse_Categories_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

