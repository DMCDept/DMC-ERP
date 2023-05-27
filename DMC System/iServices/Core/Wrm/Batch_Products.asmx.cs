using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Wrm
{
    /// <summary>
    /// Summary description for Batch_Products
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Batch_Products : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Batch_Products()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.String BarCode = null;
            if (Data[2].Length != 0)
                BarCode = Data[2];

            System.Guid? ProductQID = null;
            if (Data[3].Length != 0)
                ProductQID = new Guid(Data[3]);

            System.Int32? CopySID = null;
            if (Data[4].Length != 0)
                CopySID = Convert.ToInt16(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Guid? WarehouseQID = null;
            if (Data[9].Length != 0)
                WarehouseQID = new Guid(Data[9]);

            System.Guid? VendorQID = null;
            if (Data[10].Length != 0)
                VendorQID = new Guid(Data[10]);

            System.Guid? CountryQID = null;
            if (Data[11].Length != 0)
                CountryQID = new Guid(Data[11]);
             
            System.Guid? TransactionQID = null;
            if (Data[12].Length != 0)
                TransactionQID = new Guid(Data[12]);
            
            System.Int32? DetailID = null;
            if (Data[13].Length != 0)
                DetailID = Convert.ToInt32(Data[13]);

            System.Guid? iAccountQID = null;
            if (Data[14].Length != 0)
                iAccountQID = new Guid(Data[14]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = batch_Products.GetOrigin(
                    BatchQID,
                    SID, 
                    BarCode,
                    ProductQID,
                    CopySID,
                    UomQID,
                    PackageQID,
                    ExtensionQID,
                    ValueQID,
                    WarehouseQID,
                    VendorQID,
                    CountryQID,
                    TransactionQID,
                    DetailID,
                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.String BarCode = null;
            if (Data[2].Length != 0)
                BarCode = Data[2];

            System.Guid? ProductQID = null;
            if (Data[3].Length != 0)
                ProductQID = new Guid(Data[3]);

            System.Int32? CopySID = null;
            if (Data[4].Length != 0)
                CopySID = Convert.ToInt16(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Guid? WarehouseQID = null;
            if (Data[9].Length != 0)
                WarehouseQID = new Guid(Data[9]);

            System.Guid? VendorQID = null;
            if (Data[10].Length != 0)
                VendorQID = new Guid(Data[10]);

            System.Guid? CountryQID = null;
            if (Data[11].Length != 0)
                CountryQID = new Guid(Data[11]);

            System.Guid? TransactionQID = null;
            if (Data[12].Length != 0)
                TransactionQID = new Guid(Data[12]);

            System.Int32? DetailID = null;
            if (Data[13].Length != 0)
                DetailID = Convert.ToInt32(Data[13]);

            System.Guid? iAccountQID = null;
            if (Data[14].Length != 0)
                iAccountQID = new Guid(Data[14]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                batch_Products.GetView(BatchQID,
                    SID,
                    BarCode,
                    ProductQID,
                    CopySID,
                    UomQID,
                    PackageQID,
                    ExtensionQID,
                    ValueQID,
                    WarehouseQID,
                    VendorQID,
                    CountryQID,
                    TransactionQID,
                    DetailID,
                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + batch_Products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in batch_Products.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in batch_Products.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Batch_Products_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.String BarCode = null;
            if (Data[2].Length != 0)
                BarCode = Data[2];

            System.Guid? ProductQID = null;
            if (Data[3].Length != 0)
                ProductQID = new Guid(Data[3]);

            System.Int32? CopySID = null;
            if (Data[4].Length != 0)
                CopySID = Convert.ToInt16(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Guid? WarehouseQID = null;
            if (Data[9].Length != 0)
                WarehouseQID = new Guid(Data[9]);

            System.Guid? VendorQID = null;
            if (Data[10].Length != 0)
                VendorQID = new Guid(Data[10]);

            System.Guid? CountryQID = null;
            if (Data[11].Length != 0)
                CountryQID = new Guid(Data[11]);

            System.Guid? TransactionQID = null;
            if (Data[12].Length != 0)
                TransactionQID = new Guid(Data[12]);

            System.Int32? DetailID = null;
            if (Data[13].Length != 0)
                DetailID = Convert.ToInt32(Data[13]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[14].Length != 0)
                Top = Data[14];

            System.String Where = null;
            if (Data[15].Length != 0)
                Where = Data[15];


            System.String Keyword = null;
            if (Data[16].Length != 0)
                Keyword = Data[16];


            System.String Order = null;
            if (Data[17].Length != 0)
                Order = Data[17];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);


            #region Batch_Products
            try
            {
                #region iWrm_Batch_Products_Sp_Qry  
                batch_Products.iWrm_Batch_Products_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    BatchQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    WarehouseQID,
                                                    VendorQID,
                                                    CountryQID,
                                                    TransactionQID,
                                                    DetailID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in batch_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in batch_Products.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "ReceivingDate" || dc.ColumnName == "ProductionDate")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Quantity")  || dc.ColumnName.Contains("Value") )
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("ExpiredDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);

                    }

                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Batch_Products_Fn_Count  
                TotalRecordsNo = batch_Products.iWrm_Batch_Products_Fn_Count(null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Batch_Products_Sp_Qry_Count  
                batch_Products.iWrm_Batch_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     BatchQID,
                                     SID,
                                     BarCode,
                                     ProductQID,
                                     CopySID,
                                     UomQID,
                                     PackageQID,
                                     ExtensionQID,
                                     ValueQID,
                                     WarehouseQID,
                                     VendorQID,
                                     CountryQID,
                                     TransactionQID,
                                     DetailID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Batch_Products]", BatchQID, null, null, SID, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (SID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Batch_Products_Sp_Qry_Balance(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.String BarCode = null;
            if (Data[2].Length != 0)
                BarCode = Data[2];

            System.Guid? ProductQID = null;
            if (Data[3].Length != 0)
                ProductQID = new Guid(Data[3]);

            System.Int32? CopySID = null;
            if (Data[4].Length != 0)
                CopySID = Convert.ToInt16(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Guid? WarehouseQID = null;
            if (Data[9].Length != 0)
                WarehouseQID = new Guid(Data[9]);

            System.Guid? VendorQID = null;
            if (Data[10].Length != 0)
                VendorQID = new Guid(Data[10]);

            System.Guid? CountryQID = null;
            if (Data[11].Length != 0)
                CountryQID = new Guid(Data[11]);

            System.Guid? TransactionQID = null;
            if (Data[12].Length != 0)
                TransactionQID = new Guid(Data[12]);

            System.Int32? DetailID = null;
            if (Data[13].Length != 0)
                DetailID = Convert.ToInt32(Data[13]);

            System.Guid? BalanceWarehouseQID = null;
            if (Data[14].Length != 0)
                BalanceWarehouseQID = new Guid(Data[14]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[15].Length != 0)
                Top = Data[15];

            System.String Where = null;
            if (Data[16].Length != 0)
                Where = Data[16];


            System.String Keyword = null;
            if (Data[17].Length != 0)
                Keyword = Data[17];


            System.String Order = null;
            if (Data[18].Length != 0)
                Order = Data[18];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);


            #region Batch_Products
            try
            {
                #region iWrm_Batch_Products_Sp_Qry_Balance  
                batch_Products.iWrm_Batch_Products_Sp_Qry_Balance(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    BatchQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    WarehouseQID,
                                                    VendorQID,
                                                    CountryQID,
                                                    TransactionQID,
                                                    DetailID,
                                                    BalanceWarehouseQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in batch_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in batch_Products.Columns)
                {
                    if (!AcceptBalance(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "ReceivingDate" || dc.ColumnName == "ProductionDate")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("LocalOnHand") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("ExpiredDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);

                    }

                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Batch_Products]", BatchQID, null, null, SID, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (SID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
             
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Batch_Products_Sp_ViewQry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.String BarCode = null;
            if (Data[2].Length != 0)
                BarCode = Data[2];

            System.Guid? ProductQID = null;
            if (Data[3].Length != 0)
                ProductQID = new Guid(Data[3]);

            System.Int32? CopySID = null;
            if (Data[4].Length != 0)
                CopySID = Convert.ToInt16(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Guid? PackageQID = null;
            if (Data[6].Length != 0)
                PackageQID = new Guid(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.Guid? WarehouseQID = null;
            if (Data[9].Length != 0)
                WarehouseQID = new Guid(Data[9]);

            System.Guid? VendorQID = null;
            if (Data[10].Length != 0)
                VendorQID = new Guid(Data[10]);

            System.Guid? CountryQID = null;
            if (Data[11].Length != 0)
                CountryQID = new Guid(Data[11]);

            System.Guid? TransactionQID = null;
            if (Data[12].Length != 0)
                TransactionQID = new Guid(Data[12]);

            System.Int32? DetailID = null;
            if (Data[13].Length != 0)
                DetailID = Convert.ToInt32(Data[13]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[14].Length != 0)
                Top = Data[14];

            System.String Where = null;
            if (Data[15].Length != 0)
                Where = Data[15];


            System.String Keyword = null;
            if (Data[16].Length != 0)
                Keyword = Data[16];


            System.String Order = null;
            if (Data[17].Length != 0)
                Order = Data[17];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);


            #region Batch_Products
            try
            {
                #region iWrm_Batch_Products_Sp_Qry  
                batch_Products.iWrm_Batch_Products_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    BatchQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    WarehouseQID,
                                                    VendorQID,
                                                    CountryQID,
                                                    TransactionQID,
                                                    DetailID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in batch_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in batch_Products.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "ReceivingDate" || dc.ColumnName == "ProductionDate")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("Value"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName.Contains("ExpiredDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);

                    }

                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Batch_Products_Fn_Count  
                TotalRecordsNo = batch_Products.iWrm_Batch_Products_Fn_Count(null, null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Batch_Products_Sp_Qry_Count  
                batch_Products.iWrm_Batch_Products_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     BatchQID,
                                     SID,
                                     BarCode,
                                     ProductQID,
                                     CopySID,
                                     UomQID,
                                     PackageQID,
                                     ExtensionQID,
                                     ValueQID,
                                     WarehouseQID,
                                     VendorQID,
                                     CountryQID,
                                     TransactionQID,
                                     DetailID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Batch_Products_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String BarCode = null;
            if (Data[2] != null && Data[2].Length != 0)
                BarCode = Data[2];

            System.Guid? ProductQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                ProductQID = new Guid(Data[3]);

            System.Byte? Decimal = null;
            if (Data[4] != null && Data[4].Length != 0)
                Decimal = Convert.ToByte(Data[4]);

            System.Int32? CopySID = null;
            if (Data[5].Length != 0)
                CopySID = Convert.ToInt32(Data[5]);

            System.String OriginNumber = null;
            if (Data[6] != null && Data[6].Length != 0)
                OriginNumber = Data[6];

            System.Guid? UomQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                UomQID = new Guid(Data[7]);

            System.Decimal? UomQuantity = null;
            if (Data[8] != null && Data[8].Length != 0)
                UomQuantity = Convert.ToDecimal(Data[8]);

            System.Guid? PackageQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                PackageQID = new Guid(Data[9]);

            System.Decimal? PackageQuantity = null;
            if (Data[10] != null && Data[10].Length != 0)
                PackageQuantity = Convert.ToDecimal(Data[10]);

            System.Guid? ExtensionQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                ExtensionQID = new Guid(Data[11]);

            System.Guid? ValueQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                ValueQID = new Guid(Data[12]);

            System.String ValueSeries = null;
            if (Data[13] != null && Data[13].Length != 0)
                ValueSeries = Data[13];

            System.String lot = null;
            if (Data[14] != null && Data[14].Length != 0)
                lot = Data[14];

            System.Decimal? Quantity = null;
            if (Data[15] != null && Data[15].Length != 0)
                Quantity = Convert.ToDecimal(Data[15]);

            System.Decimal? Value1 = null;
            if (Data[16] != null && Data[16].Length != 0)
                Value1 = Convert.ToDecimal(Data[16]);

            System.Decimal? Value2 = null;
            if (Data[17] != null && Data[17].Length != 0)
                Value2 = Convert.ToDecimal(Data[17]);

            System.Decimal? Value3 = null;
            if (Data[18] != null && Data[18].Length != 0)
                Value3 = Convert.ToDecimal(Data[18]);

            System.Guid? WarehouseQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                WarehouseQID = new Guid(Data[19]);

            System.Guid? VendorQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                VendorQID = new Guid(Data[20]);

            System.Guid? CountryQID = null;
            if (Data[21] != null && Data[21].Length != 0)
                CountryQID = new Guid(Data[21]);

            System.DateTime? ReceivingDate = null;
            if (Data[22] != null && Data[22].Length != 0)
                ReceivingDate = Convert.ToDateTime(Data[22]);

            System.DateTime? ProductionDate = null;
            if (Data[23] != null && Data[23].Length != 0)
                ProductionDate = Convert.ToDateTime(Data[23]);

            System.Int16? LifeTimeDatepart = null;
            if (Data[24] != null && Data[24].Length != 0)
                LifeTimeDatepart = Convert.ToInt16(Data[24]);

            System.Int16? LifeTime = null;
            if (Data[25] != null && Data[25].Length != 0)
                LifeTime = Convert.ToInt16(Data[25]);

            System.DateTime? ExpiredDate = null;
            if (Data[26] != null && Data[26].Length != 0)
                ExpiredDate = Convert.ToDateTime(Data[26]);

            System.Guid? TransactionQID = null;
            if (Data[27] != null && Data[27].Length != 0)
                TransactionQID = new Guid(Data[27]);

            System.Int32? DetailID = null;
            if (Data[28] != null && Data[28].Length != 0)
                DetailID = Convert.ToInt32(Data[28]);

            System.String Notes = null;
            if (Data[29] != null && Data[29].Length != 0)
                Notes = Data[29];

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Batch-Products";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);


            try
            {
                #region iWrm_Batch_Products_Sp_Ins
                batch_Products.iWrm_Batch_Products_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   BatchQID,
                   ref SID,
                   BarCode,
                   ProductQID,
                   Decimal,
                   CopySID,
                   OriginNumber,
                   UomQID,
                   UomQuantity,
                   PackageQID,
                   PackageQuantity,
                   ExtensionQID,
                   ValueQID,
                   ValueSeries,
                   lot,
                   Quantity,
                   Value1,
                   Value2,
                   Value3,
                   WarehouseQID,
                   VendorQID,
                   CountryQID,
                   ReceivingDate,
                   ProductionDate,
                   LifeTimeDatepart,
                   LifeTime,
                   ExpiredDate,
                   TransactionQID,
                   DetailID,
                   Notes,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion               
                    iMessageText = "Number of effected rows is " + batch_Products.Rows.Count.ToString();
               
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetBatchProducts(BatchQID,SID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Batch_Products_Sp_Upd(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Guid? BatchQIDOld = null;
            if (Data[1].Length != 0)
                BatchQIDOld = new Guid(Data[1]);;

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Int32? SIDOld = null;
            if (Data[3].Length != 0)
                SIDOld = Convert.ToInt32(Data[3]);

            System.String BarCode = null;
            if (Data[4] != null && Data[4].Length != 0)
                BarCode = Data[4];

            System.Guid? ProductQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                ProductQID = new Guid(Data[5]);

            System.Byte? Decimal = null;
            if (Data[6] != null && Data[6].Length != 0)
                Decimal = Convert.ToByte(Data[6]);

            System.Int32? CopySID = null;
            if (Data[7] != null && Data[7].Length != 0)
                CopySID = Convert.ToInt32(Data[7]);

            System.String OriginNumber = null;
            if (Data[8] != null && Data[8].Length != 0)
                OriginNumber = Data[8];

            System.Guid? UomQID = null;
            if (Data[9] != null &&  Data[9].Length != 0)
                UomQID = new Guid(Data[9]);

            System.Decimal? UomQuantity = null;
            if (Data[10] != null && Data[10].Length != 0)
                UomQuantity = Convert.ToDecimal(Data[10]);

            System.Guid? PackageQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                PackageQID = new Guid(Data[11]);

            System.Decimal? PackageQuantity = null;
            if (Data[12] != null && Data[12].Length != 0)
                PackageQuantity = Convert.ToDecimal(Data[12]);

            System.Guid? ExtensionQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                ExtensionQID = new Guid(Data[13]);

            System.Guid? ValueQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                ValueQID = new Guid(Data[14]);

            System.String ValueSeries = null;
            if (Data[15] != null && Data[15].Length != 0)
                ValueSeries = Data[15];

            System.String lot = null;
            if (Data[16] != null && Data[16].Length != 0)
                lot = Data[16];

            System.Decimal? Quantity = null;
            if (Data[17] != null && Data[17].Length != 0)
                Quantity = Convert.ToDecimal(Data[17]);

            System.Decimal? Value1 = null;
            if (Data[18] != null && Data[18].Length != 0)
                Value1 = Convert.ToDecimal(Data[18]);

            System.Decimal? Value2 = null;
            if (Data[19] != null && Data[19].Length != 0)
                Value2 = Convert.ToDecimal(Data[19]);

            System.Decimal? Value3 = null;
            if (Data[20] != null && Data[20].Length != 0)
                Value3 = Convert.ToDecimal(Data[20]);

            System.Guid? WarehouseQID = null;
            if (Data[21] != null && Data[21].Length != 0)
                WarehouseQID = new Guid(Data[21]);

            System.Guid? VendorQID = null;
            if (Data[22] != null && Data[22].Length != 0)
                VendorQID = new Guid(Data[22]);

            System.Guid? CountryQID = null;
            if (Data[23] != null && Data[23].Length != 0)
                CountryQID = new Guid(Data[23]);

            System.DateTime? ReceivingDate = null;
            if (Data[24] != null && Data[24].Length != 0)
                ReceivingDate = Convert.ToDateTime(Data[24]);

            System.DateTime? ProductionDate = null;
            if (Data[25] != null && Data[25].Length != 0)
                ProductionDate = Convert.ToDateTime(Data[25]);

            System.Int16? LifeTimeDatepart = null;
            if (Data[26] != null && Data[26].Length != 0)
                LifeTimeDatepart = Convert.ToInt16(Data[26]);

            System.Int16? LifeTime = null;
            if (Data[27] != null && Data[27].Length != 0)
                LifeTime = Convert.ToInt16(Data[27]);

            System.DateTime? ExpiredDate = null;
            if (Data[28] != null && Data[28].Length != 0)
                ExpiredDate = Convert.ToDateTime(Data[28]);

            System.Guid? TransactionQID = null;
            if (Data[29] != null && Data[29].Length != 0)
                TransactionQID = new Guid(Data[29]);

            System.Int32? DetailID = null;
            if (Data[30] != null && Data[30].Length != 0)
                DetailID = Convert.ToInt32(Data[30]);

            System.String Notes = null;
            if (Data[31] != null && Data[31].Length != 0)
                Notes = Data[31];

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Batch-Products";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);


            try
            {
                #region iWrm_Batch_Products_Sp_Upd
                batch_Products.iWrm_Batch_Products_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   BatchQID,
                   BatchQIDOld,
                   SID,
                   SIDOld,
                   BarCode,
                   ProductQID,
                   Decimal,
                   CopySID,
                   OriginNumber,
                   UomQID,
                   UomQuantity,
                   PackageQID,
                   PackageQuantity,
                   ExtensionQID,
                   ValueQID,
                   ValueSeries,
                   lot,
                   Quantity,
                   Value1,
                   Value2,
                   Value3,
                   WarehouseQID,
                   VendorQID,
                   CountryQID,
                   ReceivingDate,
                   ProductionDate,
                   LifeTimeDatepart,
                   LifeTime,
                   ExpiredDate,
                   TransactionQID,
                   DetailID,
                   Notes,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + batch_Products.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetBatchProducts(BatchQID, SID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Batch_Products_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? BatchQID = null;
            if (Data[0].Length != 0)
                BatchQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt16(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);


            try
            {
                batch_Products.iWrm_Batch_Products_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 BatchQID,
                                 SID,
                                 iUser,
                                 ref iMessage,
                                 ref iMessageText,
                                 iDeleteRelatedData,
                                 iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            //iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Batch_Products]", BatchQID, null, null, SID, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetBatchProducts(System.Guid? BatchQID, System.Int32? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.String BarCode = null;
            System.Guid? ProductQID = null;
            System.Int32? CopySID = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
            System.Guid? WarehouseQID = null;
            System.Guid? VendorQID = null;
            System.Guid? CountryQID = null;
            System.Guid? TransactionQID = null;
            System.Int32? DetailID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Batch_Products batch_Products = new iCore.Wrm.iWrm_Batch_Products(Hallmark);
            #region GetBatchProducts
            batch_Products.iWrm_Batch_Products_Sp_Qry(
                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    BatchQID,
                                                    SID,
                                                    BarCode,
                                                    ProductQID,
                                                    CopySID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
                                                    WarehouseQID,
                                                    VendorQID,
                                                    CountryQID,
                                                    TransactionQID,
                                                    DetailID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in batch_Products.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in batch_Products.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);
                    else if (dc.ColumnName == "ReceivingDate" || dc.ColumnName == "ProductionDate" || dc.ColumnName == "ExpiredDate")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else if (dc.ColumnName.Contains("QID") || dc.ColumnName == "ValueSeries")
                    {
                        datastring = data.ToString();
                    }
                    else if (dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("Value"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }

                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "BatchQID": result = true; break;
                case "SID": result = true; break;
                case "BarCode": result = true; break;
                case "ProductQID": result = true; break;
                case "Decimal": result = true; break;
                case "CopySID": result = true; break;
                case "OriginNumber": result = true; break;
                case "UomQID": result = true; break;
                case "UomQuantity": result = true; break;
                case "PackageQID": result = true; break;
                case "PackageQuantity": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "ValueSeries": result = true; break;
                case "Lot": result = true; break;
                case "Quantity": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TotalQuantity": result = true; break;
                case "WarehouseQID": result = true; break;
                case "VendorQID": result = true; break;
                case "CountryQID": result = true; break;
                case "ReceivingDate": result = true; break;
                case "ProductionDate": result = true; break;
                case "LifeTimeDatepart": result = true; break;
                case "LifeTime": result = true; break;
                case "ExpiredDate": result = true; break;
                case "TransactionQID": result = true; break;
                case "DetailID": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "ExpID": result = true; break;
                case "iLangBarCode": result = true; break;
                case "iLangOriginNumber": result = true; break;
                case "iLangValueSeries": result = true; break;
                case "iLangNotes": result = true; break;
                case "BatchQID_Description": result = true; break;
                case "iLangBatchQID_Description": result = true; break;
                case "TransactionQID_Description": result = true; break;
                case "iLangTransactionQID_Description": result = true; break;
                case "DetailID_Notes": result = true; break;
                case "iLangDetailID_Notes": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "iLangProductQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "CopySID_OriginNumber": result = true; break;
                case "iLangCopySID_OriginNumber": result = true; break;
                case "BarCode_BarCode": result = true; break;
                case "iLangBarCode_BarCode": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "VendorQID_Name": result = true; break;
                case "iLangVendorQID_Name": result = true; break;
                case "CountryQID_Name": result = true; break;
                case "iLangCountryQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "BatchQID_iUID": result = true; break;
                case "BatchQID_iVID": result = true; break;
                case "BatchQID_BatID": result = true; break;
                case "BatPro_ID": result = true; break;

                default: result = false; break;
            }
            return result;
        }
        bool AcceptBalance(string name)
        {
            bool result = false;
            switch (name)
            {
                case "BatchQID": result = true; break;
                case "SID": result = true; break;
                case "BarCode": result = true; break;
                case "ProductQID": result = true; break;
                case "Decimal": result = true; break;
                case "CopySID": result = true; break;
                case "OriginNumber": result = true; break;
                case "UomQID": result = true; break;
                case "UomQuantity": result = true; break;
                case "PackageQID": result = true; break;
                case "PackageQuantity": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "ValueSeries": result = true; break;
                case "Lot": result = true; break;
                case "Quantity": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TotalQuantity": result = true; break;
                case "WarehouseQID": result = true; break;
                case "VendorQID": result = true; break;
                case "CountryQID": result = true; break;
                case "ReceivingDate": result = true; break;
                case "ProductionDate": result = true; break;
                case "LifeTimeDatepart": result = true; break;
                case "LifeTime": result = true; break;
                case "ExpiredDate": result = true; break;
                case "TransactionQID": result = true; break;
                case "DetailID": result = true; break;
                case "BalanceWarehouseQID": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "ExpID": result = true; break;
                case "iLangBarCode": result = true; break;
                case "iLangOriginNumber": result = true; break;
                case "iLangValueSeries": result = true; break;
                case "iLangNotes": result = true; break;
                case "BatchQID_Description": result = true; break;
                case "iLangBatchQID_Description": result = true; break;
                case "TransactionQID_Description": result = true; break;
                case "iLangTransactionQID_Description": result = true; break;
                case "DetailID_Notes": result = true; break;
                case "iLangDetailID_Notes": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "iLangProductQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "iLangExtensionQID_Name": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iLangValueQID_Name": result = true; break;
                case "CopySID_OriginNumber": result = true; break;
                case "iLangCopySID_OriginNumber": result = true; break;
                case "BarCode_BarCode": result = true; break;
                case "iLangBarCode_BarCode": result = true; break;
                case "UomQID_Name": result = true; break;
                case "iLangUomQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "iLangPackageQID_Name": result = true; break;
                case "VendorQID_Name": result = true; break;
                case "iLangVendorQID_Name": result = true; break;
                case "CountryQID_Name": result = true; break;
                case "iLangCountryQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "iLangWarehouseQID_Name": result = true; break;
                case "BatchQID_iUID": result = true; break;
                case "BatchQID_iVID": result = true; break;
                case "BatchQID_BatID": result = true; break;
                case "BatPro_ID": result = true; break;
                case "OnHand": result = true; break;
                case "LocalOnHand": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
