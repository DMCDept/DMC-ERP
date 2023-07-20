jQuery(window).ready(
    function () {
        InitProduct_Brands();
    }
);

//Save
function Product_Brands_Save() {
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

    let iQID = $('#inputhiddenProduct_Brands').val();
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

    var FullDescription = standardDiv.find('#textareaFullDescription').val();
    argument.push(FullDescription);//FullDescription     5

    argument.push('');//LogoURL    6

    let Keywords = metaDiv.find('#inputKeywords').val();
    argument.push(Keywords);//Keywords    7

    var MetaDescription = metaDiv.find('#textareaMetaDescription').val();
    argument.push(MetaDescription);//MetaDescription     8

    let MetaTitle = metaDiv.find('#inputMetaTitle').val();
    argument.push(MetaTitle);//MetaTitle    9

    let MetaTags = metaDiv.find('#inputMetaTags').val();
    argument.push(MetaTags);//MetaTags    10

    argument.push('');//iModify     11

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Product_Brands.asmx/iWrm_Product_Brands_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Product_Brands.asmx/iWrm_Product_Brands_Sp_Upd";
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
                //saveTableLocalizations(response.d); 
                if (iQID === '') ShowNewProduct_Brands(response.d);
                else UpdateProduct_BrandsRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Product Brand Saved Successfully!', "Success", "#divProduct_Brands", "before");
                else AlertDissmissalText('Product Brand Updated Successfully!', "Success", "#divProduct_Brands", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function ShowNewProduct_Brands(result) {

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
        var Name = row["Name"];
        
        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Product_Brands_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Product_Brands_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyProduct_Brands').prepend(newrowdetails);

}

function UpdateProduct_BrandsRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenProduct_Brands').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var iUID = row[2];
    var Name = row[3];
        

    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
       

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


    var iQID = $('#inputhiddenProduct_Brands').val();


    var langArgu = [];

    let ObjectName = '[iWrm].[Product_Brands]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        var langDivMeta = jQuery('#' + NodeName.toLowerCase() + 'MetaDataTab');

        var LangName = langDiv.find('#inputName').val();
        var LangDescription = langDiv.find('#textareaDescription').val();
        var LangFullDescription = langDiv.find('#textareaFullDescription').val();

        var LangKeywords = langDivMeta.find('#inputKeywords').val();
        var LangMetaDescription = langDivMeta.find('#textareaMetaDescription').val();
        var LangMetaTitle = langDivMeta.find('#inputMetaTitle').val();
        var LangMetaTags = langDivMeta.find('#inputMetaTags').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Product Brand Localizations Was Not Saved!', "Danger", "#divProduct_Brands", "before");
                else AlertDissmissalText('Product Brand Localizations Saved Successfully!', "Success", "#divProduct_Brands", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

//Delete
function Product_Brands_Delete() {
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


    iQID = $('#inputhiddenProduct_Brands').val();


    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Product_Brands.asmx/iWrm_Product_Brands_Sp_Del";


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
                $('#inputhiddenProduct_Brands').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Product Brand, it is Already Used!', "Danger", "#divProduct_Brands", "before");
                else {
                    Product_Brands_Qry('Search');
                    AlertDissmissalText('Product Brand Deleted Successfully!', "Warning", "#divProduct_Brands", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });

}

function DeleteProduct_Brands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenProduct_Brands').val(iQID);

}

//Qry
function Product_Brands_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Product_BrandsLoad").removeClass(["d-none"]);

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
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Brands.asmx/iWrm_Product_Brands_Sp_Qry";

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
                ShowProduct_BrandsResults(response.d);
                ShowProduct_Brands(response.d);
                $("#Product_BrandsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });


}

function ShowProduct_BrandsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowProduct_Brands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProduct_Brands').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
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
              

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
       
        rowdetails += '<td>';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Product_Brands_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Product_Brands_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProduct_Brands').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProducts", "after");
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
        AlertDissmissalText(cls, "#divProducts", "before");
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
function Product_Brands_View(event, iQID) {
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
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Brands.asmx/iWrm_Product_Brands_Sp_Qry";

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
                    ViewProduct_Brands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteProduct_Brands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });


}

function ViewProduct_Brands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Name = row["Name"];
    var Description = row["Description"];
    var FullDescription = row["FullDescription"];
    var LogoURL = row["LogoURL"];
    var Keywords = row["Keywords"];
    var MetaDescription = row["MetaDescription"];
    var MetaTitle = row["MetaTitle"];
    var MetaTags = row["MetaTags"];
    var iAccountQID = row["iAccountQID"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenProduct_Brands').val(iQID);

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');
    var metaDiv = jQuery('#DataTabStandardmeta');

    //basictab    
    basicDiv.find('#inputiUID').val(iUID); 
    basicDiv.find('#inputLogoURL').val(LogoURL); 
    standardDiv.find('#inputName').val(Name);    
    standardDiv.find('#textareaDescription').val(Description);
    standardDiv.find('#textareaFullDescription').val(FullDescription);
   
    metaDiv.find('#inputKeywords').val(Keywords);
    metaDiv.find('#textareaMetaDescription').val(MetaDescription);
    metaDiv.find('#inputMetaTitle').val(MetaTitle);
    metaDiv.find('#inputMetaTags').val(MetaTags);

    //systemtab
    jQuery('#labeliQID').text(iQID);
    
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

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let iQID = $('#inputhiddenProduct_Brands').val();
    let ObjectName = '[iWrm].[Product_Brands]';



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


        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);
               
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
    standardDiv.find('#inputName').val(""); 
    standardDiv.find('#textareaDescription').val("");
    standardDiv.find('#textareaFullDescription').val("");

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

    $('#inputhiddenProduct_Brands').val('');
}

//init
function InitProduct_Brands() {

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
                Product_Brands_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

