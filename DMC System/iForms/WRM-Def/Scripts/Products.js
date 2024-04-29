jQuery(window).ready(
    function () {
        InitProducts();        
    }    
);

//Save
function Products_Save() {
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

    let iQID = $('#inputhiddenProduct').val();
    var standardDiv = jQuery('#DataTabStandard');
    var metaDiv = jQuery('#DataTabStandardmeta');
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

    
    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID2
    let ID = jQuery('#inputID').val();
    argument.push(ID);//ID3

    let RootQID = jQuery('#SelectRoot').val();
    if (RootQID === 'Load')
        RootQID = '';
    argument.push(RootQID);//RootQID4

    let Name = standardDiv.find('#inputProductName').val();
    argument.push(Name);//Name5
    let Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description6
    argument.push('');//ImageUrl7

    let ExtensionQID = jQuery('#SelectExtension').val();
    if (ExtensionQID === 'Load')
        ExtensionQID = '';
    argument.push(ExtensionQID);//ExtensionQID8

    let HasOriginNumber = '';
    if ($("#checkboxHasOriginNumber").is(':checked'))
        HasOriginNumber = true;
    else 
        HasOriginNumber = false;
    argument.push(HasOriginNumber);//HasOriginNumber    9
    let OriginNumberRegEx = jQuery('#inputOriginNumberRegEx').val();
    argument.push(OriginNumberRegEx);//OriginNumberRegEx10
    let HasBatch = '';
    if ($("#checkboxHasBatch").is(':checked'))
        HasBatch = true;
    else
        HasBatch = false;
    argument.push(HasBatch);//HasBatch11

    let TypeQID = jQuery('#SelectType').val();
    if (TypeQID === 'Load')
        TypeQID = '';
    argument.push(TypeQID);//TypeQID12

    let CategoryQID = jQuery('#SelectCategory').val();
    if (CategoryQID === 'Load')
        CategoryQID = '';
    argument.push(CategoryQID);//CategoryQID13

    let ClassQID = jQuery('#SelectClass').val();
    if (ClassQID === 'Load')
        ClassQID = '';
    argument.push(ClassQID);//ClassQID14

    let SeasonQID = jQuery('#SelectSeason').val();
    if (SeasonQID === 'Load')
        SeasonQID = '';
    argument.push(SeasonQID);//SeasonQID15

    let FamilyQID = jQuery('#SelectFamily').val();
    if (FamilyQID === 'Load')
        FamilyQID = '';
    argument.push(FamilyQID);//FamilyQID16

    let BrandQID = jQuery('#SelectBrand').val();
    if (BrandQID === 'Load')
        BrandQID = '';
    argument.push(BrandQID);//BrandQID17

    let MaterialQID = jQuery('#SelectMaterial').val();
    if (MaterialQID === 'Load')
        MaterialQID = '';
    argument.push(MaterialQID);//MaterialQID18

    let DegreeQID = jQuery('#SelectDegree').val();
    if (DegreeQID === 'Load')
        DegreeQID = '';
    argument.push(DegreeQID);//DegreeQID19

    let VendorQID = jQuery('#SelectVendor').val();
    if (VendorQID === 'Load')
        VendorQID = '';
    argument.push(VendorQID);//VendorQID20

    let OriginQID = jQuery('#SelectOrigin').val();
    if (OriginQID === 'Load')
        OriginQID = '';
    argument.push(OriginQID);//OriginQID21

    let UomQID = jQuery('#SelectUom').val();
    if (UomQID === 'Load')
        UomQID = '';
    argument.push(UomQID);//UomQID22

    let PackageQID = jQuery('#SelectPackage').val();
    if (PackageQID === 'Load')
        PackageQID = '';
    argument.push(PackageQID);//PackageQID23

    let Decimal = jQuery('#inputDecimal').val();
    argument.push(Decimal);//Decimal24
    let NumberOfValues = jQuery('#inputNumberOfValues').val();
    argument.push(NumberOfValues);//NumberOfValues25
    let Value1 = jQuery('#inputValue1').val();
    argument.push(Value1);//Value1 26
    let Value2 = jQuery('#inputValue2').val();
    argument.push(Value2);//Value2 27
    let Value3 = jQuery('#inputValue3').val();
    argument.push(Value3);//Value3 28

    let TaxQID = jQuery('#SelectTax').val();
    if (TaxQID === 'Load')
        TaxQID = '';
    argument.push(TaxQID);//TaxQID29

    let IsTaxFree = '';
    if ($("#checkboxIsTaxFree").is(':checked'))
        IsTaxFree = true;
    else 
        IsTaxFree = false;
    argument.push(IsTaxFree);//IsTaxFree    30
    let MaxQuantity = jQuery('#inputMaxQuantity').val();
    argument.push(MaxQuantity);//MaxQuantity 31
    let MinQuantity = jQuery('#inputMinQuantity').val();
    argument.push(MinQuantity);//MinQuantity32
    let GenerateDayCount = jQuery('#inputGenerateDayCount').val();
    argument.push(GenerateDayCount);//GenerateDayCount33
    let IsBatch = '';
    if ($("#checkboxIsBatch").is(':checked'))
        IsBatch = true;
    else 
        IsBatch = false;
    argument.push(IsBatch);//IsBatch34
    let IsExpired = '';
    if ($("#checkboxIsExpired").is(':checked'))
        IsExpired = true;
    else 
        IsExpired = false;
    argument.push(IsExpired);//IsExpired    35
    let LifeTimeDatepart = jQuery('#inputLifeTimeDatepart').val();
    argument.push(LifeTimeDatepart);//LifeTimeDatepart 36
    let LifeTime = jQuery('#inputLifeTime').val();
    argument.push(LifeTime);//LifeTime 37
    let IsStoped = '';
    if ($("#checkboxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);//IsStoped 38
    let IsAllowed = '';
    if ($("#checkboxIsAllowed").is(':checked'))
        IsAllowed = true;
    else
        IsAllowed = false;
    argument.push(IsAllowed);//IsAllowed 39
    let IsTracked = '';
    if ($("#checkboxIsTracked").is(':checked'))
        IsTracked = true;
    else
        IsTracked = false;
    argument.push(IsTracked);//IsTracked 40
    let IsKit = '';
    if ($("#checkboxIsKit").is(':checked'))
        IsKit = true;
    else 
        IsKit = false;
    argument.push(IsKit);//IsKit 41
    let FullDescription = standardDiv.find('#textareaFullDescription').val();
    argument.push(FullDescription);//FullDescription   42

    let Keywords = metaDiv.find('#inputMetaKeywords').val();
    argument.push(Keywords);//Keywords 43
    let MetaDescription = metaDiv.find('#textareaMetaDescription').val();
    argument.push(MetaDescription);//MetaDescription 44
    let MetaTitle = metaDiv.find('#inputMetaTitle').val();
    argument.push(MetaTitle);//MetaTitle 45
    let MetaTags = metaDiv.find('#inputMetaTags').val();
    argument.push(MetaTags);//MetaTags 46


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Upd";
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
                getProduct(response.d);
                //saveTableLocalizations(response.d);
                if (iQID === '') ShowNewProduct(response.d);
                else { UpdateProductRow(argument); }
                clearForm();                 
                if (event === 'Insert') AlertDissmissalText('Product Saved Successfully!', "Success", "#divProducts", "before");
                else AlertDissmissalText('Product Updated Successfully!', "Success", "#divProducts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProducts", "before");
            }
        });
}

function getProduct(result) {

    //$('#inputhiddenProduct').val('');
    //$('#inputhiddenExtension').val('');

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    } '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        $('#inputhiddenProduct').val(iQID);
        var ExtensionQID_Name = row["ExtensionQID_Name"];
        $('#inputhiddenExtension').val(ExtensionQID_Name);
    }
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

   
    var iQID = $('#inputhiddenProduct').val();


    var langArgu = [];

    let ObjectName = '[iWrm].[Products]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        var langDivMeta = jQuery('#' + NodeName.toLowerCase() + 'MetaDataTab');


        var LangName = langDiv.find('#inputProductName').val();
        var LangDescription = langDiv.find('#textareaDescription').val();
        var LangFullDescription = langDiv.find('#textareaFullDescription').val();

        var LangKeywords = langDivMeta.find('#inputMetaKeywords').val();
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Product Localizations Was Not Saved!', "Danger", "#divProducts", "before");
                else AlertDissmissalText('Product Localizations Saved Successfully!', "Success", "#divProducts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProducts", "before");
            }
        });
}

function ShowNewProduct(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var ProductName = row["Name"];
        var ExtensionQID_Name = row["ExtensionQID_Name"];
        var HasOriginNumber = row["HasOriginNumber"];
        var HasBatch = row["HasBatch"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ProductNameField">' + ProductName + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ExtensionField">' + ExtensionQID_Name + '</td>';
        //Check HasOriginNumber
        newrowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (HasOriginNumber === 'True')
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasOriginNumberField" checked disabled="">';
        else
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasOriginNumberField" disabled="">';
        newrowdetails += '<label class="custom-control-label" for="' + iQID + '-HasOriginNumberField">&nbsp;</label>';
        newrowdetails += '</div></td>';

        //Check HasBatch
        newrowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (HasBatch === 'True')
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasBatchField" checked disabled="">';
        else
            newrowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasBatchField" disabled="">';
        newrowdetails += '<label class="custom-control-label" for="' + iQID + '-HasBatchField">&nbsp;</label>';
        newrowdetails += '</div></td>';

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Products_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Products_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }
    
    $('#tbodyProducts').prepend(newrowdetails);

}

function UpdateProductRow(data) {
    
    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenProduct').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    var ProductiUID = row[2];
    var ProductName = row[5];
    var ExtensionQID_Name = $('#inputhiddenExtension').val();
    var HasOriginNumber = row[9];
    var HasBatch = row[11];


    UpdRow.find('#' + iQID + '-iUIDField').text(ProductiUID);
    UpdRow.find('#' + iQID + '-ProductNameField').text(ProductName);
    UpdRow.find('#' + iQID + '-ExtensionField').text(ExtensionQID_Name);

    if (HasOriginNumber === 'True' || HasOriginNumber === true)
        UpdRow.find('#' + iQID + '-HasOriginNumberField').prop("checked", true);
    else
        UpdRow.find('#' + iQID + '-HasOriginNumberField').prop("checked", false);

    if (HasBatch === 'True' || HasBatch === true)
        UpdRow.find('#' + iQID + '-HasBatchField').prop("checked", true);
    else
        UpdRow.find('#' + iQID + '-HasBatchField').prop("checked", false);
}

//Delete
function Products_Delete() {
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

    let iQID = $('#inputhiddenProduct').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Del";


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
                $('#inputhiddenProduct').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Product, it is Already Used!', "Danger", "#divProducts", "before");
                else {
                    Products_Qry('Search');
                    AlertDissmissalText('Product Deleted Successfully!', "Warning", "#divProducts", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProducts", "before");
            }
        });
    
}

function DeleteProduct(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenProduct').val(iQID);

}

//Qry
function Products_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#DroductLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    
    var argument = [];
    argument.push(''); //iQID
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
    let Top = jQuery('#inputTop').val();
    argument.push('Top ' + Top);//Top
    //argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword + '%');//Keyword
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
                if (event === 'load') {
                    ShowLanguage(response.d);                    
                    ShowLanguageMeta(response.d);                      
                }
                ShowProductsResults(response.d);
                ShowProducts(response.d);
                $("#DroductLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProducts", "before");
            }
        });
    
    
}

function ShowProductsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    
    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowProducts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProducts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update Product');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var ProductName = row["Name"];
        var ExtensionQID_Name = row["ExtensionQID_Name"];
        var HasOriginNumber = row["HasOriginNumber"];
        var HasBatch = row["HasBatch"];

       
        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ProductNameField">' + ProductName + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ExtensionField">' + ExtensionQID_Name + '</td>';
        //Check HasOriginNumber
        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (HasOriginNumber === 'True')
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasOriginNumberField" checked disabled="">';
        else
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasOriginNumberField" disabled="">';
        rowdetails += '<label class="custom-control-label" for="' + iQID + '-HasOriginNumberField">&nbsp;</label>';
        rowdetails += '</div></td>';

        //Check HasBatch
        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (HasBatch === 'True')
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasBatchField" checked disabled="">';
        else
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-HasBatchField" disabled="">';
        rowdetails += '<label class="custom-control-label" for="' + iQID + '-HasBatchField">&nbsp;</label>';
        rowdetails += '</div></td>';
       
        //table row Controls
        rowdetails += '<td class="text-center">';
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Products_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Products_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';       

        //$(".modal-footer #btnSave-Continue").attr("disabled", "true");
    }
    $('#tbodyProducts').append(rowdetails);     
    
}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divProducts", "before");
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
function Products_View(event, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $('#inputhiddenProduct').val('');
    $('#inputhiddenExtension').val('');

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(iQID);//iQID
    argument.push('');//RootQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID
    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//SeasonQID
    argument.push('');//FamilyQID
    argument.push('');//BrandQID
    argument.push('');//MaterialQID
    argument.push('');//DegreeQID
    argument.push('');//DegreeQID
    argument.push('');//VendorQID
    argument.push('');//OriginQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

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
                if (event === 'ViewCick') {                    
                    ViewProducts(response.d);
                    ViewSelectCommands(response.d);
                   // viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteProduct(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProducts", "before");
            }
        });


}

function ViewProducts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let ID = row["ID"];
    let RootQID = row["RootQID"];
    let ProductName = row["Name"];
    let Description = row["Description"];
    let ImageUrl = row["ImageUrl"];
    let ExtensionQID = row["ExtensionQID"];
    let HasOriginNumber = row["HasOriginNumber"];
    let OriginNumberRegEx = row["OriginNumberRegEx"];
    let HasBatch = row["HasBatch"];
    let TypeQID = row["TypeQID"];
    let CategoryQID = row["CategoryQID"];
    let ClassQID = row["ClassQID"];
    let SeasonQID = row["SeasonQID"];
    let FamilyQID = row["FamilyQID"];
    let BrandQID = row["BrandQID"];
    let MaterialQID = row["MaterialQID"];
    let DegreeQID = row["DegreeQID"];
    let VendorQID = row["VendorQID"];
    let OriginQID = row["OriginQID"];
    let UomQID = row["UomQID"];
    let PackageQID = row["PackageQID"];
    let Decimal = row["Decimal"];
    let NumberOfValues = row["NumberOfValues"];
    let Value1 = row["Value1"];
    let Value2 = row["Value2"];
    let Value3 = row["Value3"];
    let TaxQID = row["TaxQID"];
    let IsTaxFree = row["IsTaxFree"];
    let MaxQuantity = row["MaxQuantity"];
    let MinQuantity = row["MinQuantity"];
    let GenerateDayCount = row["GenerateDayCount"];
    let IsBatch = row["IsBatch"];
    let IsExpired = row["IsExpired"];
    let LifeTimeDatepart = row["LifeTimeDatepart"];
    let LifeTime = row["LifeTime"];
    let IsStoped = row["IsStoped"];
    let IsAllowed = row["IsAllowed"];
    let IsTracked = row["IsTracked"];
    let IsKit = row["IsKit"];
    let FullDescription = row["FullDescription"];
    let Keywords = row["Keywords"];
    let MetaDescription = row["MetaDescription"];
    let MetaTitle = row["MetaTitle"];
    let MetaTags = row["MetaTags"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let ExtensionQID_Name = row["ExtensionQID_Name"];

    $('#inputhiddenProduct').val(iQID);
    $('#inputhiddenExtension').val(ExtensionQID_Name);


    let EmptyLbl = 'This Field Is Empty';

    var standardDiv = jQuery('#DataTabStandard');
    var metaDiv = jQuery('#DataTabStandardmeta');

    jQuery('#inputiUID').val(iUID);
    jQuery('#inputID').val(ID);
    jQuery('#inputOriginNumberRegEx').val(OriginNumberRegEx);
    standardDiv.find('#inputProductName').val(ProductName);
    standardDiv.find('#textareaDescription').val(Description);
    standardDiv.find('#textareaFullDescription').val(FullDescription);

    jQuery('#inputDecimal').val(Decimal);
    jQuery('#inputNumberOfValues').val(NumberOfValues);
    jQuery('#inputValue1').val(Value1);
    jQuery('#inputValue2').val(Value2);
    jQuery('#inputValue3').val(Value3);    
    jQuery('#inputMaxQuantity').val(MaxQuantity);
    jQuery('#inputMinQuantity').val(MinQuantity);
    jQuery('#inputGenerateDayCount').val(GenerateDayCount);    
    jQuery('#inputLifeTimeDatepart').val(LifeTimeDatepart);
    jQuery('#inputLifeTime').val(LifeTime);

    if (HasOriginNumber === true || HasOriginNumber === 'True')
        $("#checkboxHasOriginNumber").prop("checked", true);
    else
        $("#checkboxHasOriginNumber").prop("checked", false);
    if (HasBatch === true || HasBatch === 'True')
        $("#checkboxHasBatch").prop("checked", true);
    else
        $("#checkboxHasBatch").prop("checked", false);
    if (IsBatch === true || IsBatch === 'True')
        $("#checkboxIsBatch").prop("checked", true);
    else
        $("#checkboxIsBatch").prop("checked", false);
    if (IsExpired === true || IsExpired === 'True')
        $("#checkboxIsExpired").prop("checked", true);
    else
        $("#checkboxIsExpired").prop("checked", false);
    if (IsStoped === true || IsStoped === 'True')
        $("#checkboxIsStoped").prop("checked", true);
    else
        $("#checkboxIsStoped").prop("checked", false);
    if (IsAllowed === true || IsAllowed === 'True')
        $("#checkboxIsAllowed").prop("checked", true);
    else
        $("#checkboxIsAllowed").prop("checked", false);
    if (IsTracked === true || IsTracked === 'True')
        $("#checkboxIsTracked").prop("checked", true);
    else
        $("#checkboxIsTracked").prop("checked", false);
    if (IsKit === true || IsKit === 'True')
        $("#checkboxIsKit").prop("checked", true);
    else
        $("#checkboxIsKit").prop("checked", false);
    if (IsTaxFree === true || IsTaxFree === 'True')
        $("#checkboxIsTaxFree").prop("checked", true);
    else
        $("#checkboxIsTaxFree").prop("checked", false);

    
    metaDiv.find('#inputMetaKeywords').val(Keywords);
    metaDiv.find('#textareaMetaDescription').val(MetaDescription);
    metaDiv.find('#inputMetaTitle').val(MetaTitle);
    metaDiv.find('#inputMetaTags').val(MetaTags);

    

    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelRootQID').text(RootQID);
    jQuery('#labelExtensionQID').text(ExtensionQID);
    jQuery('#labelTypeQID').text(TypeQID);
    jQuery('#labelCategoryQID').text(CategoryQID);
    jQuery('#labelClassQID').text(ClassQID);
    jQuery('#labelSeasonQID').text(SeasonQID);
    jQuery('#labelFamilyQID').text(FamilyQID);
    jQuery('#labelBrandQID').text(BrandQID);
    jQuery('#labelMaterialQID').text(MaterialQID);
    jQuery('#labelDegreeQID').text(DegreeQID);
    jQuery('#labelVendorQID').text(VendorQID);
    jQuery('#labelOriginQID').text(OriginQID);
    jQuery('#labelUomQID').text(UomQID);
    jQuery('#labelPackageQID').text(PackageQID);
    jQuery('#labelTaxQID').text(TaxQID);

    if (RootQID === '')
        jQuery('#labelRootQID').text(EmptyLbl);
    if (ExtensionQID === '')
        jQuery('#labelExtensionQID').text(EmptyLbl);
    if (TypeQID === '')
        jQuery('#labelTypeQID').text(EmptyLbl);
    if (CategoryQID === '')
        jQuery('#labelCategoryQID').text(EmptyLbl);
    if (ClassQID === '')
        jQuery('#labelClassQID').text(EmptyLbl);
    if (SeasonQID === '')
        jQuery('#labelSeasonQID').text(EmptyLbl);
    if (FamilyQID === '')
        jQuery('#labelFamilyQID').text(EmptyLbl);
    if (BrandQID === '')
        jQuery('#labelBrandQID').text(EmptyLbl);
    if (MaterialQID === '')
        jQuery('#labelMaterialQID').text(EmptyLbl);
    if (DegreeQID === '')
        jQuery('#labelDegreeQID').text(EmptyLbl);
    if (VendorQID === '')
        jQuery('#labelVendorQID').text(EmptyLbl);
    if (OriginQID === '')
        jQuery('#labelOriginQID').text(EmptyLbl);
    if (UomQID === '')
        jQuery('#labelUomQID').text(EmptyLbl);
    if (PackageQID === '')
        jQuery('#labelPackageQID').text(EmptyLbl);
    if (TaxQID === '')
        jQuery('#labelTaxQID').text(EmptyLbl);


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
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var RootQID = row["RootQID"];
    var ExtensionQID = row["ExtensionQID"];
    var TypeQID = row["TypeQID"];
    var CategoryQID = row["CategoryQID"];
    var ClassQID = row["ClassQID"];
    var SeasonQID = row["SeasonQID"];
    var FamilyQID = row["FamilyQID"];
    var BrandQID = row["BrandQID"];
    var MaterialQID = row["MaterialQID"];
    var DegreeQID = row["DegreeQID"];
    var VendorQID = row["VendorQID"];
    var OriginQID = row["OriginQID"];
    var UomQID = row["UomQID"];
    var PackageQID = row["PackageQID"];
    var TaxQID = row["TaxQID"];

    var ExtensionQID_Name = row["ExtensionQID_Name"];
    var ClassQID_Description = row["ClassQID_Description"];
    var TypeQID_Description = row["TypeQID_Description"];
    var PackageQID_Name = row["PackageQID_Name"];
    var SeasonQID_Name = row["SeasonQID_Name"];
    var UomQID_Name = row["UomQID_Name"];
    var FamilyQID_Name = row["FamilyQID_Name"];
    var OriginQID_Name = row["OriginQID_Name"];
    var CategoryQID_Description = row["CategoryQID_Description"];
    var DegreeQID_Description = row["DegreeQID_Description"];
    var RootQID_Name = row["RootQID_Name"];
    var MaterialQID_Name = row["MaterialQID_Name"];
    var BrandQID_Name = row["BrandQID_Name"];
    var VendorQID_Name = row["VendorQID_Name"];
    var TaxQID_Description = row["TaxQID_Description"];

    if (ExtensionQID !== '') {
    let Extensionoption = '<optgroup id="optgroupSelectedextentionoptions" label="Selected  Extension">\n';
    Extensionoption += '<option value="' + ExtensionQID + '">' + ExtensionQID_Name + '</option>\n';
    Extensionoption += '</optgroup>';
    jQuery('#SelectExtension').prepend(Extensionoption);
    jQuery('#SelectExtension').val(ExtensionQID);
    $("#SelectExtension").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    }); }

    if (VendorQID !== '') { 
    let vendoroption = '<optgroup id="optgroupSelectedvendoroptions" label="Selected  Selected Vendor">\n';
    vendoroption += '<option value="' + VendorQID + '">' + VendorQID_Name + '</option>\n';
    vendoroption += '</optgroup>';
    jQuery('#SelectVendor').prepend(vendoroption);
    jQuery('#SelectVendor').val(VendorQID);
    $("#SelectVendor").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });}

    if (RootQID !== '') { 
    let rootoption = '<optgroup id="optgroupSelectedrootoptions" label="Selected  Vendor Root">\n';
    rootoption += '<option value="' + RootQID + '">' + RootQID_Name + '</option>\n';
    rootoption += '</optgroup>';
    jQuery('#SelectRoot').prepend(rootoption);
    jQuery('#SelectRoot').val(RootQID);
    $("#SelectRoot").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });}

    if (ClassQID !== '') { 
    let Classoption = '<optgroup id="optgroupSelectedClassoptions" label="Selected  CLass">\n';
    Classoption += '<option value="' + ClassQID + '">' + ClassQID_Description + '</option>\n';
    Classoption += '</optgroup>';
    jQuery('#SelectClass').prepend(Classoption);
    jQuery('#SelectClass').val(ClassQID);
    $("#SelectClass").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });}

    if (TypeQID !== '') { 
    let Typeoption = '<optgroup id="optgroupSelectedTypeoptions" label="Selected  Type">\n';
    Typeoption += '<option value="' + TypeQID + '">' + TypeQID_Description + '</option>\n';
    Typeoption += '</optgroup>';
    jQuery('#SelectType').prepend(Typeoption);
    jQuery('#SelectType').val(TypeQID);
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });}

    if (PackageQID !== '') {
    let Packageoption = '<optgroup id="optgroupSelectedPackageoptions" label="Selected  Package">\n';
    Packageoption += '<option value="' + PackageQID + '">' + PackageQID_Name + '</option>\n';
    Packageoption += '</optgroup>';
    jQuery('#SelectPackage').prepend(Packageoption);
    jQuery('#SelectPackage').val(PackageQID);
    $("#SelectPackage").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    }); }

    if (SeasonQID !== '') { 
    let Seasonoption = '<optgroup id="optgroupSelectedSeasonoptions" label="Selected  Season">\n';
    Seasonoption += '<option value="' + SeasonQID + '">' + SeasonQID_Name + '</option>\n';
    Seasonoption += '</optgroup>';
    jQuery('#SelectSeason').prepend(Seasonoption);
    jQuery('#SelectSeason').val(SeasonQID);
    $("#SelectSeason").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });}

    if (UomQID !== '') {
    let UOMoption = '<optgroup id="optgroupSelectedUOMoptions" label="Selected  Season">\n';
    UOMoption += '<option value="' + UomQID + '">' + UomQID_Name + '</option>\n';
    UOMoption += '</optgroup>';
    jQuery('#SelectUom').prepend(UOMoption);
    jQuery('#SelectUom').val(UomQID);
    $("#SelectUom").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    }); }

    if (FamilyQID !== '') {
    let familyoption = '<optgroup id="optgroupSelectedfamilyoptions" label="Selected  Family">\n';
    familyoption += '<option value="' + FamilyQID + '">' + FamilyQID_Name + '</option>\n';
    familyoption += '</optgroup>';
    jQuery('#SelectFamily').prepend(familyoption);
    jQuery('#SelectFamily').val(FamilyQID);
    $("#SelectFamily").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    }); }

    if (CategoryQID !== '') { 
    let categoryoption = '<optgroup id="optgroupSelectedcategoryoptions" label="Selected  Category">\n';
    categoryoption += '<option value="' + CategoryQID + '">' + CategoryQID_Description + '</option>\n';
    categoryoption += '</optgroup>';
    jQuery('#SelectCategory').prepend(categoryoption);
    jQuery('#SelectCategory').val(CategoryQID);
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });}

    if (DegreeQID !== '') {
    let degreeoption = '<optgroup id="optgroupSelecteddegreeoptions" label="Selected  Degree">\n';
    degreeoption += '<option value="' + DegreeQID + '">' + DegreeQID_Description + '</option>\n';
    degreeoption += '</optgroup>';
    jQuery('#SelectDegree').prepend(degreeoption);
    jQuery('#SelectDegree').val(DegreeQID);
    $("#SelectDegree").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    }); }

    if (MaterialQID !== '') { 
    let materialoption = '<optgroup id="optgroupSelectedmaterialoptions" label="Selected  Material">\n';
    materialoption += '<option value="' + MaterialQID + '">' + MaterialQID_Name + '</option>\n';
    materialoption += '</optgroup>';
    jQuery('#SelectMaterial').prepend(materialoption);
    jQuery('#SelectMaterial').val(MaterialQID);
    $("#SelectMaterial").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });}

    if (BrandQID !== '') {
    let brandoption = '<optgroup id="optgroupSelectedbrandoptions" label="Selected  Brand">\n';
    brandoption += '<option value="' + BrandQID + '">' + BrandQID_Name + '</option>\n';
    brandoption += '</optgroup>';
    jQuery('#SelectBrand').prepend(brandoption);
    jQuery('#SelectBrand').val(BrandQID);
    $("#SelectBrand").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    }); }

    if (OriginQID !== '') {
    let originoption = '<optgroup id="optgroupSelectedoriginoptions" label="Selected  Origin">\n';
    originoption += '<option value="' + OriginQID + '">' + OriginQID_Name + '</option>\n';
    originoption += '</optgroup>';
    jQuery('#SelectOrigin').prepend(originoption);
    jQuery('#SelectOrigin').val(OriginQID);
    $("#SelectOrigin").change(function () {
        $(this).children("option:selected").val();
    }); }

    if (TaxQID !== '') {
    let taxoption = '<optgroup id="optgroupSelectedtaxoptions" label="Selected  Tax">\n';
    taxoption += '<option value="' + TaxQID + '">' + TaxQID_Description + '</option>\n';
    taxoption += '</optgroup>';
    jQuery('#SelectTax').prepend(taxoption);
    jQuery('#SelectTax').val(TaxQID);
    $("#SelectTax").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });     }
    
}

function viewTableLocalizations(result) { 

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProducts", "before");
        return;
    }


    let ProductiQID = $('#inputhiddenProduct').val();
    let ObjectName = '[iWrm].[Products]';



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
            langDiv.find('#inputProductName').val(DataText);
        if (ColumnName === 'Description')
            langDiv.find('#textareaDescription').val(DataText);
        if (ColumnName === 'FullDescription')
            langDiv.find('#textareaFullDescription').val(DataText);

        if (ColumnName === 'Keywords')
            langDivMeta.find('#inputMetaKeywords').val(DataText);
        if (ColumnName === 'MetaDescription')
            langDivMeta.find('#textareaMetaDescription').val(DataText);
        if (ColumnName === 'MetaTitle')
            langDivMeta.find('#inputMetaTitle').val(DataText);
        if (ColumnName === 'MetaTags')
            langDivMeta.find('#inputMetaTags').val(DataText);


    }


}

//clear
function clearForm() {
    var standardDiv = jQuery('#DataTabStandard');
    var metaDiv = jQuery('#DataTabStandardmeta');

    jQuery('#inputiUID').val('');
    jQuery('#inputID').val('');
    jQuery('#inputOriginNumberRegEx').val('');
    standardDiv.find('#inputProductName').val('');
    standardDiv.find('#textareaDescription').val('');
    standardDiv.find('#textareaFullDescription').val('');

    jQuery('#inputDecimal').val(0);
    jQuery('#inputNumberOfValues').val(1);
    jQuery('#inputValue1').val(1);
    jQuery('#inputValue2').val(1);
    jQuery('#inputValue3').val(1);
    jQuery('#inputMaxQuantity').val(0);
    jQuery('#inputMinQuantity').val(0);
    jQuery('#inputGenerateDayCount').val(1);
    jQuery('#inputLifeTimeDatepart').val(1);
    jQuery('#inputLifeTime').val(1);

    $("#checkboxHasOriginNumber").prop("checked", false);
    $("#checkboxHasBatch").prop("checked", false);
    $("#checkboxIsBatch").prop("checked", false);
    $("#checkboxIsExpired").prop("checked", false);
    $("#checkboxIsStoped").prop("checked", false);
    $("#checkboxIsAllowed").prop("checked", false);
    $("#checkboxIsTracked").prop("checked", false);
    $("#checkboxIsKit").prop("checked", false);
    $("#checkboxIsTaxFree").prop("checked", false);


    metaDiv.find('#inputMetaKeywords').val('');
    metaDiv.find('#textareaMetaDescription').val('');
    metaDiv.find('#inputMetaTitle').val('');
    metaDiv.find('#inputMetaTags').val('');

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputMetaKeywords').val('');
        langDiv.find('#textareaMetaDescription').val('');
        langDiv.find('#textareaFullDescription').val('');
    }   

    for (im = 0; im < LangRows.length; ++im) {

        var NodeNameMeta = LangRows[im];
        var langDivMeta = jQuery('#' + NodeNameMeta + 'MetaDataTab');
        langDivMeta.find('#inputMetaTitle').val('');
        langDivMeta.find('#inputMetaTags').val('');
        langDivMeta.find('#inputProductName').val('');
        langDivMeta.find('#textareaDescription').val('');
    }   

    jQuery('#SelectExtension').val('');
    $("#SelectExtension").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectVendor').val('');
    $("#SelectVendor").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectRoot').val('');
    $("#SelectRoot").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectClass').val('');
    $("#SelectClass").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectType').val('');
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectPackage').val('');
    $("#SelectPackage").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectSeason').val('');
    $("#SelectSeason").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectUom').val('');
    $("#SelectUom").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectFamily').val('');
    $("#SelectFamily").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectCategory').val('');
    $("#SelectCategory").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectDegree').val('');
    $("#SelectDegree").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectMaterial').val('');
    $("#SelectMaterial").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectBrand').val('');
    $("#SelectBrand").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectOrigin').val('');
    $("#SelectOrigin").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#SelectTax').val('');
    $("#SelectTax").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    $("#optgroupSelectedextentionoptions").remove();
    $("#optgroupSelectedvendoroptions").remove();
    $("#optgroupSelectedrootoptions").remove();
    $("#optgroupSelectedClassoptions").remove();
    $("#optgroupSelectedTypeoptions").remove();
    $("#optgroupSelectedPackageoptions").remove();
    $("#optgroupSelectedSeasonoptions").remove();
    $("#optgroupSelectedUOMoptions").remove();
    $("#optgroupSelectedfamilyoptions").remove();
    $("#optgroupSelectedcategoryoptions").remove();
    $("#optgroupSelecteddegreeoptions").remove();
    $("#optgroupSelectedmaterialoptions").remove();
    $("#optgroupSelectedbrandoptions").remove();
    $("#optgroupSelectedoriginoptions").remove();
    $("#optgroupSelectedtaxoptions").remove();

    $('#inputhiddenProduct').val('');
}


function InitProducts() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divProducts");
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
                //jQuery('#inputDateTime').setNow();
                Products_Qry('load');                
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });    

}

