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
    /// Summary description for Product_Kit
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Product_Kit : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Product_Kit()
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
            System.Guid? KitQID = null;
            if (Data[0].Length != 0)
                KitQID = new Guid(Data[0]);
           
            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);
           
            System.Guid? ProductQID = null;
            if (Data[2].Length != 0)
                ProductQID = new Guid(Data[2]);
           
            System.Guid? UomQID = null;
            if (Data[3].Length != 0)
                UomQID = new Guid(Data[3]);
            
            System.Guid? PackageQID = null;
            if (Data[4].Length != 0)
                PackageQID = new Guid(Data[4]);
           
            System.Guid? ExtensionQID = null;
            if (Data[5].Length != 0)
                ExtensionQID = new Guid(Data[5]);
            
            System.Guid? ValueQID = null;
            if (Data[6].Length != 0)
                ValueQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;
            if (Data[7].Length != 0)
                iAccountQID = new Guid(Data[7]);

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
            #endregion

            iCore.Wrm.iWrm_Product_Kit product_Kit = new iCore.Wrm.iWrm_Product_Kit(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = product_Kit.GetOrigin(
                             KitQID,
                             SID,
                             ProductQID,
                             UomQID,
                             PackageQID,
                             ExtensionQID,
                             ValueQID,
                             iAccountQID
                             );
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

            System.Guid? KitQID = null;
            if (Data[0].Length != 0)
                KitQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ProductQID = null;
            if (Data[2].Length != 0)
                ProductQID = new Guid(Data[2]);

            System.Guid? UomQID = null;
            if (Data[3].Length != 0)
                UomQID = new Guid(Data[3]);

            System.Guid? PackageQID = null;
            if (Data[4].Length != 0)
                PackageQID = new Guid(Data[4]);

            System.Guid? ExtensionQID = null;
            if (Data[5].Length != 0)
                ExtensionQID = new Guid(Data[5]);

            System.Guid? ValueQID = null;
            if (Data[6].Length != 0)
                ValueQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;
            if (Data[7].Length != 0)
                iAccountQID = new Guid(Data[7]);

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
            #endregion

            iCore.Wrm.iWrm_Product_Kit product_Kit = new iCore.Wrm.iWrm_Product_Kit(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                product_Kit.GetView(
                             KitQID,
                             SID,
                             ProductQID,
                             UomQID,
                             PackageQID,
                             ExtensionQID,
                             ValueQID,
                             iAccountQID
                             );
                #endregion
                iMessageText = "Number of effected rows is " + product_Kit.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in product_Kit.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in product_Kit.Columns)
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
        public string iWrm_Product_Kit_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? KitQID = null;
            if (Data[0].Length != 0)
                KitQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ProductQID = null;
            if (Data[2].Length != 0)
                ProductQID = new Guid(Data[2]);

            System.Guid? UomQID = null;
            if (Data[3].Length != 0)
                UomQID = new Guid(Data[3]);

            System.Guid? PackageQID = null;
            if (Data[4].Length != 0)
                PackageQID = new Guid(Data[4]);

            System.Guid? ExtensionQID = null;
            if (Data[5].Length != 0)
                ExtensionQID = new Guid(Data[5]);

            System.Guid? ValueQID = null;
            if (Data[6].Length != 0)
                ValueQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[7].Length != 0)
                Top = Data[7];

            System.String Where = null;
            if (Data[8].Length != 0)
                Where = Data[8];


            System.String Keyword = null;
            if (Data[9].Length != 0)
                Keyword = Data[9];


            System.String Order = null;
            if (Data[10].Length != 0)
                Order = Data[10];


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
            #endregion

            iCore.Wrm.iWrm_Product_Kit product_Kit = new iCore.Wrm.iWrm_Product_Kit(Hallmark);


            #region Product_Kit
            try
            {
                #region iWrm_Product_Kit_Sp_Qry  
                product_Kit.iWrm_Product_Kit_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    KitQID,
                                                    SID,
                                                    ProductQID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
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


            foreach (System.Data.DataRow dr in product_Kit.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in product_Kit.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iWrm_Product_Kit_Fn_Count  
                TotalRecordsNo = product_Kit.iWrm_Product_Kit_Fn_Count(null , null);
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
                #region iWrm_Product_Kit_Sp_Qry_Count  
                product_Kit.iWrm_Product_Kit_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     KitQID,
                                     SID,
                                     ProductQID,
                                     UomQID,
                                     PackageQID,
                                     ExtensionQID,
                                     ValueQID,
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
            if (KitQID != null && SID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Product_Kit]", KitQID, null, null, SID, null,
                                                                              null, null, null, ref iMessage, ref iMessageText, null, null, null, null, null);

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

            if (KitQID == null && SID == null)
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
        public string iWrm_Product_Kit_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? KitQID = null;
            if (Data[0].Length != 0)
                KitQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ProductQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ProductQID = new Guid(Data[2]);

            System.Guid? UomQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                UomQID = new Guid(Data[3]);

            System.Decimal? UomQuantity = null;
            if (Data[4] != null && Data[4].Length != 0)
                UomQuantity = Convert.ToDecimal(Data[4]);

            System.Guid? PackageQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                PackageQID = new Guid(Data[5]);

            System.Decimal? PackageQuantity = null;
            if (Data[6] != null && Data[6].Length != 0)
                PackageQuantity = Convert.ToDecimal(Data[6]);

            System.Guid? ExtensionQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                ExtensionQID = new Guid(Data[7]);

            System.Guid? ValueQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                ValueQID = new Guid(Data[8]);

            System.String ValueSeries = null;
            if (Data[9] != null && Data[9].Length != 0)
                ValueSeries = Data[9];

            System.Guid? BatchQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                BatchQID = new Guid(Data[10]);

            System.Int32? BatchSID = null;
            if (Data[11] != null && Data[11].Length != 0)
                BatchSID = Convert.ToInt32(Data[11]);

            System.DateTime? ExpiredDate = null;
            if (Data[12] != null && Data[12].Length != 0)
                ExpiredDate = Convert.ToDateTime(Data[12]);
            
            System.Decimal? Quantity = null;
            if (Data[13] != null && Data[13].Length != 0)
                Quantity = Convert.ToDecimal(Data[13]);

            System.Decimal? Value1 = null;
            if (Data[14] != null && Data[14].Length != 0)
                Value1 = Convert.ToDecimal(Data[14]);

            System.Decimal? Value2 = null;
            if (Data[15] != null && Data[15].Length != 0)
                Value2 = Convert.ToDecimal(Data[15]);

            System.Decimal? Value3 = null;
            if (Data[16] != null && Data[16].Length != 0)
                Value3 = Convert.ToDecimal(Data[16]);

            System.Decimal? CostPercentage = null;
            if (Data[17] != null && Data[17].Length != 0)
                CostPercentage = Convert.ToDecimal(Data[17]);

            System.String Notes = null;
            if (Data[18] != null && Data[18].Length != 0)
                Notes = Data[18];

            System.Guid? iAccountQID = null;

            System.String iEntry = null;
            if (Data[19] != null && Data[19].Length != 0)
                iEntry = Data[19];

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Product-Kit";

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

            iCore.Wrm.iWrm_Product_Kit product_Kit = new iCore.Wrm.iWrm_Product_Kit(Hallmark);


            try
            {
                #region iWrm_Product_Kit_Sp_Ins
                product_Kit.iWrm_Product_Kit_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   KitQID,
                   SID,
                   ProductQID,
                   UomQID,
                   UomQuantity,
                   PackageQID,
                   PackageQuantity,
                   ExtensionQID,
                   ValueQID,
                   ValueSeries,
                   BatchQID,
                   BatchSID,
                   ExpiredDate,
                   Quantity,
                   Value1,
                   Value2,
                   Value3,
                   CostPercentage,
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
                iMessageText = "Number of effected rows is " + product_Kit.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetProduct_Kit(KitQID, SID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Product_Kit_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? KitQID = null;
            if (Data[0].Length != 0)
                KitQID = new Guid(Data[0]);

            System.Guid? KitQIDOld = null;
            if (Data[1].Length != 0)
                KitQIDOld = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Int32? SIDOld = null;
            if (Data[3].Length != 0)
                SIDOld = Convert.ToInt32(Data[3]);

            System.Guid? ProductQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                ProductQID = new Guid(Data[4]);

            System.Guid? UomQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                UomQID = new Guid(Data[5]);

            System.Decimal? UomQuantity = null;
            if (Data[6] != null && Data[6].Length != 0)
                UomQuantity = Convert.ToDecimal(Data[6]);

            System.Guid? PackageQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                PackageQID = new Guid(Data[7]);

            System.Decimal? PackageQuantity = null;
            if (Data[8] != null && Data[8].Length != 0)
                PackageQuantity = Convert.ToDecimal(Data[8]);

            System.Guid? ExtensionQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                ExtensionQID = new Guid(Data[9]);

            System.Guid? ValueQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                ValueQID = new Guid(Data[10]);

            System.String ValueSeries = null;
            if (Data[11] != null && Data[11].Length != 0)
                ValueSeries = Data[11];

            System.Guid? BatchQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                BatchQID = new Guid(Data[12]);

            System.Int32? BatchSID = null;
            if (Data[13] != null && Data[13].Length != 0)
                BatchSID = Convert.ToInt32(Data[13]);

            System.DateTime? ExpiredDate = null;
            if (Data[14] != null && Data[14].Length != 0)
                ExpiredDate = Convert.ToDateTime(Data[14]);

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

            System.Decimal? CostPercentage = null;
            if (Data[19] != null && Data[19].Length != 0)
                CostPercentage = Convert.ToDecimal(Data[19]);

            System.String Notes = null;
            if (Data[20] != null && Data[20].Length != 0)
                Notes = Data[20];

            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[21] != null && Data[21].Length != 0)
                iModify = Data[21];

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Product-Kit";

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

            iCore.Wrm.iWrm_Product_Kit product_Kit = new iCore.Wrm.iWrm_Product_Kit(Hallmark);


            try
            {
                #region iWrm_Product_Kit_Sp_Upd
                product_Kit.iWrm_Product_Kit_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   KitQID,
                   KitQIDOld,
                   SID,
                   SIDOld,
                   ProductQID,
                   UomQID,
                   UomQuantity,
                   PackageQID,
                   PackageQuantity,
                   ExtensionQID,
                   ValueQID,
                   ValueSeries,
                   BatchQID,
                   BatchSID,
                   ExpiredDate,
                   Quantity,
                   Value1,
                   Value2,
                   Value3,
                   CostPercentage,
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
                iMessageText = "Number of effected rows is " + product_Kit.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in product_Kit.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in product_Kit.Columns)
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
        public string iWrm_Product_Kit_Sp_Del(string[] Credential, string[] Data)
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


            System.Guid? KitQID = null;
            if (Data[0].Length != 0)
                KitQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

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

            iCore.Wrm.iWrm_Product_Kit product_Kit = new iCore.Wrm.iWrm_Product_Kit(Hallmark);


            try
            {
                product_Kit.iWrm_Product_Kit_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 KitQID,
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

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Product_Kit]", KitQID, null, null, SID, null,
                                                                              null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetProduct_Kit(System.Guid? KitQID , System.Int32? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? ProductQID = null;
            System.Guid? UomQID = null;
            System.Guid? PackageQID = null;
            System.Guid? ExtensionQID = null;
            System.Guid? ValueQID = null;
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
            #endregion

            iCore.Wrm.iWrm_Product_Kit product_Kit = new iCore.Wrm.iWrm_Product_Kit(Hallmark);
            #region GetProduct_Kit
            product_Kit.iWrm_Product_Kit_Sp_Qry(
                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    KitQID,
                                                    SID,
                                                    ProductQID,
                                                    UomQID,
                                                    PackageQID,
                                                    ExtensionQID,
                                                    ValueQID,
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


            foreach (System.Data.DataRow dr in product_Kit.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in product_Kit.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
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
                case "KitQID": result = true; break;
                case "SID": result = true; break;
                case "ProductQID": result = true; break;
                case "UomQID": result = true; break;
                case "UomQuantity": result = true; break;
                case "PackageQID": result = true; break;
                case "PackageQuantity": result = true; break;
                case "ExtensionQID": result = true; break;
                case "ValueQID": result = true; break;
                case "ValueSeries": result = true; break;
                case "BatchQID": result = true; break;
                case "BatchSID": result = true; break;
                case "ExpiredDate": result = true; break;
                case "Quantity": result = true; break;
                case "Value1": result = true; break;
                case "Value2": result = true; break;
                case "Value3": result = true; break;
                case "TotalQuantity": result = true; break;
                case "CostPercentage": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "KitQID_Name": result = true; break;
                case "ProductQID_Name": result = true; break;
                case "UomQID_Name": result = true; break;
                case "PackageQID_Name": result = true; break;
                case "ExtensionQID_Name": result = true; break;
                case "ValueQID_Name": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;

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
