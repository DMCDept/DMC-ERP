jQuery(window).ready(
    function () {
        InitProduct_Extension_Value();
    }
);

//Save
function Product_Extension_Values_Save() {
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

    let ProductQID = jQuery('#SelectProduct').val();
    let ValueQID = '';
    let event = '';

    if ($('#inputhiddenProduct_Extension_Value').val() === '') {
        argument.push(ProductQID);//ProductQID   0
        ValueQID = jQuery('#SelectValue').val();
        argument.push(ValueQID);//ValueQID   1
        event = 'Insert';
    }
    else {
        argument.push(ProductQID);//ProductQID  0
        argument.push(ProductQID);//ProductQIDOld 1
        ValueQID = $('#inputhiddenProduct_Extension_Value').val();
        argument.push(ValueQID);//ValueQID  2
        argument.push(ValueQID);//ValueQIDOld 3
        event = 'Update';
    }
    getProductName(ProductQID);
    getValueName(ValueQID);

  
    let ExtensionQID = jQuery('#SelectExtension').val();
    argument.push(ExtensionQID); //ExtensionQID 4
    getExtensionName(ExtensionQID);

    //let IsEnabled = '';
    //if ($("#checkboxIsEnabled").is(':checked'))
    //    IsEnabled = true;
    //else
    //    IsEnabled = false;
    //argument.push(IsEnabled);//IsEnabled    5
         
    let IsEnabled = jQuery('#inputIsEnabled').val();
    argument.push(IsEnabled);//IsEnabled     5
          

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if ($('#inputhiddenProduct_Extension_Value').val() === '') {
        srv = "/iServices/Core/Wrm/Product_Extension_Values.asmx/iWrm_Product_Extension_Values_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Product_Extension_Values.asmx/iWrm_Product_Extension_Values_Sp_Upd";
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
                if ($('#inputhiddenProduct_Extension_Value').val() === '') ShowNewProduct_Extension_Value(response.d);
                else UpdateProduct_Extension_ValueRow(argument);
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Product Extension Value Saved Successfully!', "Success", "#divProduct_Extension_Value", "before");
                else AlertDissmissalText('Product Extension Value Updated Successfully!', "Success", "#divProduct_Extension_Value", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Extension_Value", "before");
            }
        });
}

function getProductName(ProductQID) {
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
    argument.push(ProductQID); //iQID
    argument.push(''); //RootQID
    argument.push(''); //ExtensionQID
    argument.push(''); //TypeQID
    argument.push(''); //CategoryQID
    argument.push(''); //ClassQID
    argument.push(''); //SeasonQID
    argument.push(''); //FamilyQID
    argument.push(''); //BrandQID
    argument.push(''); //MaterialQID
    argument.push(''); //DegreeQID
    argument.push(''); //VendorQID
    argument.push(''); //OriginQID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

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
                initProductName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Extension_Value", "before");
            }
        });
}

function initProductName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ProductQID = row["iQID"];
    var ProductQID_Name = row["Name"];

    $('#inputhiddenProductName').val(ProductQID_Name); 
} 

function getValueName(ValueQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let ExtensionQID = $('#inputhiddenExtension_Value').val();
    var argument = [];
    argument.push(ValueQID);//iQID  
    argument.push(ExtensionQID);//ExtensionQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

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
                initValueName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Extension_Value", "before");
            }
        });


}

function initValueName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ValueQID = row["iQID"];
    var ValueQID_Name = row["Name"];

    $('#inputhiddenValueName').val(ValueQID_Name);
}

function getExtensionName(ExtensionQID) {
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
    argument.push(ExtensionQID);//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Qry";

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
                initExtensionName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Extension_Value", "before");
            }
        });


}

function initExtensionName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ExtensionQID = row["iQID"];
    var ExtensionQID_Name = row["Name"];

    $('#inputhiddenExtensionName').val(ExtensionQID_Name);
}

function ShowNewProduct_Extension_Value(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ProductQID = row["ProductQID"];
        var ValueQID = row["ValueQID"];
        var ExtensionQID = row["ExtensionQID"];
        var ProductQID_Name = row["ProductQID_Name"];
        var ValueQID_Name = row["ValueQID_Name"];
        var ExtensionQID_Name = row["ExtensionQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ProductQID + '-' + ValueQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + ValueQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + ValueQID + '-ValueQID_NameField">' + ValueQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + ValueQID + '-ExtensionQID_NameField">' + ExtensionQID_Name + '</td>';
                       
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + ValueQID + '" onclick="Product_Extension_Values_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + ValueQID + '" onclick="Product_Extension_Values_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyProduct_Extension_Value').prepend(newrowdetails);

}

function UpdateProduct_Extension_ValueRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var ProductQID = row[0];
    var ValueQID = row[2];
    var ExtensionQID = row[4];
    
    $('#inputhiddenProduct').val(ProductQID);
    $('#inputhiddenProduct_Extension_Value').val(ValueQID);
    var UpdRow = jQuery('#' + ProductQID + '-' + ValueQID + '-tr');

    var ProductQID_Name = $('#inputhiddenProductName').val();
    var ValueQID_Name = $('#inputhiddenValueName').val();
    var ExtensionQID_Name = $('#inputhiddenExtensionName').val();
    

    UpdRow.find('#' + ProductQID + '-' + ValueQID + '-ProductQID_NameField').text(ProductQID_Name);
    UpdRow.find('#' + ProductQID + '-' + ValueQID + '-ValueQID_NameField').text(ValueQID_Name);
    UpdRow.find('#' + ProductQID + '-' + ValueQID + '-ExtensionQID_NameField').text(ExtensionQID_Name);
}


//Delete
function Product_Extension_Values_Delete() {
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


    let ProductQID = $('#inputhiddenProduct').val();
    let ValueQID = $('#inputhiddenProduct_Extension_Value').val();


    argument.push(ProductQID);//ProductQID 
    argument.push(ValueQID);//ValueQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Product_Extension_Values.asmx/iWrm_Product_Extension_Values_Sp_Del";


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
                $('#inputhiddenProduct_Extension_Value').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Product Extension Value, it is Already Used!', "Danger", "#divProduct_Extension_Value", "before");
                else {
                    Product_Extension_Values_Qry('Search');
                    AlertDissmissalText('Product Extension Value Deleted Successfully!', "Warning", "#divProduct_Extension_Value", "before");
                }
              
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Extension_Value", "before");
            }
        });

}

function DeleteProduct_Extension_Value(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ProductQID = row["ProductQID"];
    let ValueQID = row["ValueQID"];
    $('#inputhiddenProduct').val(ProductQID);    
    $('#inputhiddenProduct_Extension_Value').val(ValueQID);

}

//Qry
function Product_Extension_Values_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Product_Extension_ValuesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//ProductQID 
    argument.push('');//ValueQID 
    argument.push('');//ExtensionQID 
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Extension_Values.asmx/iWrm_Product_Extension_Values_Sp_Qry";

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
                //if (event === 'load') {
                //    ShowLanguage(response.d);
                //}
                ShowProduct_Extension_ValueResults(response.d);
                ShowProduct_Extension_Value(response.d);
                $("#Product_Extension_ValuesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Extension_Value", "before");
            }
        });


} 

function ShowProduct_Extension_ValueResults(result) {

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
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowProduct_Extension_Value(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProduct_Extension_Value').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ProductQID = row["ProductQID"];
        var ValueQID = row["ValueQID"];
        var ExtensionQID = row["ExtensionQID"];
        var ProductQID_Name = row["ProductQID_Name"];
        var ValueQID_Name = row["ValueQID_Name"];
        var ExtensionQID_Name = row["ExtensionQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ProductQID + '-' + ValueQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + ValueQID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + ValueQID + '-ValueQID_NameField">' + ValueQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ProductQID + '-' + ValueQID + '-ExtensionQID_NameField">' + ExtensionQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ProductQID + ',' + ValueQID + '" onclick="Product_Extension_Values_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ProductQID + ',' + ValueQID + '" onclick="Product_Extension_Values_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProduct_Extension_Value').append(rowdetails);

}

//function ShowLanguage(result) {
//    var rows = jQuery.parseJSON(result);

//    var cls = rows.iClass;
//    var LanguageList = jQuery('#ulLanguages').html();
//    var LanguageContent = jQuery('#langtabContent').html();


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divProducts", "after");
//        return;
//    }

//    let inputlang = '';



//    for (il = 0; il < rows.iDataLang.length; ++il) {
//        let lang = '';
//        let langContent = '';

//        var langrow = rows.iDataLang[il];
//        var NodeName = langrow["NodeName"];
//        var Name = langrow["Name"];
//        var NaturalName = langrow["NaturalName"];
//        var Class = langrow["Class"];
//        var Icon = langrow["Icon"];
//        var NativeName = langrow["NativeName"];

//        if (inputlang !== '')
//            inputlang += ',';


//        var langlink = '';
//        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
//        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
//        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

//        var langtab = '';
//        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

//        lang = lang + langlink;
//        jQuery('#ulLanguages').append(lang);

//        langContent = langContent + langtab;
//        jQuery('#langtabContent').append(langContent);
//        inputlang += NodeName;
//    }


//    $('#inputhiddenLangs').val(inputlang);
//    $("#langdefLbl").eq(0).addClass(["active"]);
//    $("#DataTabStandard").addClass(["active"]);

//}

//View
function Product_Extension_Values_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ProductQID = Argus[0];
    let ValueQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ProductQID);//ProductQID
    argument.push(ValueQID);//ValueQID  
    argument.push('');//ExtensionQID  
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Extension_Values.asmx/iWrm_Product_Extension_Values_Sp_Qry";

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
                    ViewProduct_Extension_Value(response.d);
                    ViewSelectCommands(response.d);                   
                }
                if (event === 'DeleteCick')
                    DeleteProduct_Extension_Value(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProduct_Extension_Value", "before");
            }
        });
}

function ViewProduct_Extension_Value(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var ProductQID = row["ProductQID"];
    var ValueQID = row["ValueQID"];
    var ExtensionQID = row["ExtensionQID"];
    var IsEnabled = row["IsEnabled"];
    var iAccountQID = row["iAccountQID"];
    var ProductQID_Name = row["ProductQID_Name"];
    var ValueQID_Name = row["ValueQID_Name"];
    var ExtensionQID_Name = row["ExtensionQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenProduct_Extension_Value').val(ValueQID);
    $('#inputhiddenProductName').val(ProductQID_Name);
    $('#inputhiddenValueName').val(ValueQID_Name);
    $('#inputhiddenExtensionName').val(ExtensionQID_Name);

    //basictab
    jQuery('#inputIsEnabled').val(IsEnabled);

    //if (IsEnabled === true || IsEnabled === 'True')
    //    $("#checkboxIsEnabled").prop("checked", true);
    //else
    //    $("#checkboxIsEnabled").prop("checked", false);
       
   
    //systemtab
    jQuery('#labelValueQID').text(ValueQID);
    jQuery('#labelExtensionQID').text(ExtensionQID);
    jQuery('#labelProductQID').text(ProductQID);
    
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
        AlertDissmissalText(msg, cls, "#divProduct_Extension_Value", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ProductQID = row["ProductQID"];
    var ProductQID_Name = row["ProductQID_Name"];
    var ValueQID = row["ValueQID"];
    var ValueQID_Name = row["ValueQID_Name"];
    var ExtensionQID = row["ExtensionQID"];
    var ExtensionQID_Name = row["ExtensionQID_Name"];
            
           let productoption = '<optgroup id="optgroupSelectedproductoptions" label="Selected Product">\n';
            productoption += '<option value="' + ProductQID + '">' + ProductQID_Name + '</option>\n';
            productoption += '</optgroup>';
              jQuery('#SelectProduct').prepend(productoption);
            jQuery('#SelectProduct').val(ProductQID);
            $("#SelectProduct").select2().on('select2:select', function (evt) {
              $(this).attr("title", $(this).val());
            });

        
           let valueoption = '<optgroup id="optgroupSelectedvalueoptions" label="Selected Value">\n';
            valueoption += '<option value="' + ValueQID + '">' + ValueQID_Name + '</option>\n';
              valueoption += '</optgroup>';
             jQuery('#SelectValue').prepend(valueoption);
            jQuery('#SelectValue').val(ValueQID);
              $("#SelectValue").select2().on('select2:select', function (evt) {
               $(this).attr("title", $(this).val());
              });

    let extensionoption = '<optgroup id="optgroupSelectedextensionoptions" label="Selected Extension">\n';
    extensionoption += '<option value="' + ExtensionQID + '">' + ExtensionQID_Name + '</option>\n';
            extensionoption += '</optgroup>';
            jQuery('#SelectExtension').prepend(extensionoption);
           jQuery('#SelectExtension').val(ExtensionQID);
            $("#SelectExtension").select2().on('select2:select', function (evt) {
               $(this).attr("title", $(this).val());
            });



}

//Clear
function clearForm() {
   // $("#checkboxIsEnabled").prop("checked", false);
    $('#inputIsEnabled').val("");

    jQuery('#SelectProduct').val('');
    $("#SelectProduct").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedproductoptions").remove();

    jQuery('#SelectValue').val('');
    $("#SelectValue").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedvalueoptions").remove();
    $("#optgroupvalueoptions").remove();

    jQuery('#SelectExtension').val('');
    $("#SelectExtension").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedextensionoptions").remove();
    $("#optgroupextensionoptions").remove();

    $('#inputhiddenProduct_Extension_Value').val('');
}

//init
function InitProduct_Extension_Value() {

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
                Product_Extension_Values_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

