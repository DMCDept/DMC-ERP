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
    /// Summary description for Warehouses
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Warehouses : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Warehouses()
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
            

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? WarehouseQID = null;
            if (Data[1].Length != 0)
                WarehouseQID = new Guid(Data[1]);

            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);

            System.Guid? ClassQID = null;
            if (Data[3].Length != 0)
                ClassQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[4].Length != 0)
                CategoryQID = new Guid(Data[4]);

            System.Guid? DegreeQID = null;
            if (Data[5].Length != 0)
                DegreeQID = new Guid(Data[5]);

            System.Guid? KeeperQID = null;
            if (Data[6].Length != 0)
                KeeperQID = new Guid(Data[6]);
            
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
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = warehouses.GetOrigin(   iQID,
                                                    WarehouseQID,
                                                    TypeQID,
                                                    ClassQID,
                                                    CategoryQID,
                                                    DegreeQID,
                                                    KeeperQID,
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? WarehouseQID = null;
            if (Data[1].Length != 0)
                WarehouseQID = new Guid(Data[1]);

            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);

            System.Guid? ClassQID = null;
            if (Data[3].Length != 0)
                ClassQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[4].Length != 0)
                CategoryQID = new Guid(Data[4]);

            System.Guid? DegreeQID = null;
            if (Data[5].Length != 0)
                DegreeQID = new Guid(Data[5]);

            System.Guid? KeeperQID = null;
            if (Data[6].Length != 0)
                KeeperQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;
            if (Data[8].Length != 0)
                iAccountQID = new Guid(Data[8]);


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

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                warehouses.GetView(
                    iQID,
                    WarehouseQID,
                    TypeQID,
                    ClassQID,
                    CategoryQID,
                    DegreeQID,
                    KeeperQID,
                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + warehouses.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in warehouses.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in warehouses.Columns)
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
        public string iWrm_Warehouses_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? WarehouseQID = null;
            if (Data[1].Length != 0)
                WarehouseQID = new Guid(Data[1]);

            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);

            System.Guid? ClassQID = null;
            if (Data[3].Length != 0)
                ClassQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[4].Length != 0)
                CategoryQID = new Guid(Data[4]);

            System.Guid? DegreeQID = null;
            if (Data[5].Length != 0)
                DegreeQID = new Guid(Data[5]);

            System.Guid? KeeperQID = null;
            if (Data[6].Length != 0)
                KeeperQID = new Guid(Data[6]);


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
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);
          

            #region Warehouses
            try
            {
                #region iWrm_Warehouses_Sp_Qry  
                warehouses.iWrm_Warehouses_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,             
             iQID,
             WarehouseQID,
             TypeQID,
             ClassQID,
             CategoryQID,
             DegreeQID,
             KeeperQID,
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


            foreach (System.Data.DataRow dr in warehouses.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in warehouses.Columns)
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
                #region iWrm_Warehouses_Fn_Count  
                TotalRecordsNo = warehouses.iWrm_Warehouses_Fn_Count(null);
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
                #region iWrm_Warehouses_Sp_Qry_Count  
                warehouses.iWrm_Warehouses_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     WarehouseQID,
                                     TypeQID,
                                     ClassQID,
                                     CategoryQID,
                                     DegreeQID,
                                     KeeperQID,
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
            if (iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Warehouses]", iQID,null, null, null, null,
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

            if (iQID == null)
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
        public string iWrm_TrWarehouses_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? WarehouseQID = null;
            if (Data[1].Length != 0)
                WarehouseQID = new Guid(Data[1]);

            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);

            System.Guid? ClassQID = null;
            if (Data[3].Length != 0)
                ClassQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[4].Length != 0)
                CategoryQID = new Guid(Data[4]);

            System.Guid? DegreeQID = null;
            if (Data[5].Length != 0)
                DegreeQID = new Guid(Data[5]);

            System.Guid? KeeperQID = null;
            if (Data[6].Length != 0)
                KeeperQID = new Guid(Data[6]);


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
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);


            #region Warehouses
            try
            {
                Where = "[iQID] IN (SELECT [WarehouseQID] FROM [iWrm].[Warehouse_Keepers] WHERE [IsStoped] = 0 AND GETDATE() BETWEEN [FromDate] AND [ToDate])";
                #region iWrm_Warehouses_Sp_Qry  
                warehouses.iWrm_Warehouses_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             WarehouseQID,
             TypeQID,
             ClassQID,
             CategoryQID,
             DegreeQID,
             KeeperQID,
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


            foreach (System.Data.DataRow dr in warehouses.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in warehouses.Columns)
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
                #region iWrm_Warehouses_Fn_Count  
                TotalRecordsNo = warehouses.iWrm_Warehouses_Fn_Count(null);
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
                #region iWrm_Warehouses_Sp_Qry_Count  
                warehouses.iWrm_Warehouses_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     WarehouseQID,
                                     TypeQID,
                                     ClassQID,
                                     CategoryQID,
                                     DegreeQID,
                                     KeeperQID,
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
            if (iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iWrm].[Warehouses]", iQID, null, null, null, null,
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

            if (iQID == null)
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
        public string iWrm_Warehouses_Sp_Ins(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iUID = Data[1];

            System.String Name = null;
            if (Data[2] != null && Data[2].Length != 0)
                Name = Data[2];

            System.String Description = null;
            if (Data[3] != null && Data[3].Length != 0)
                Description = Data[3];

            System.Guid? WarehouseQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                WarehouseQID = new Guid(Data[4]);

            System.Guid? TypeQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                TypeQID = new Guid(Data[5]);

            System.Guid? ClassQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                ClassQID = new Guid(Data[6]);

            System.Guid? CategoryQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                CategoryQID = new Guid(Data[7]);

            System.Guid? DegreeQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                DegreeQID = new Guid(Data[8]);

            System.Guid? KeeperQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                KeeperQID = new Guid(Data[9]);

            System.Decimal? Hight = null;
            if (Data[10] != null && Data[10].Length != 0)
                Hight = Convert.ToDecimal(Data[10]);

            System.Decimal? Width = null;
            if (Data[11] != null && Data[11].Length != 0)
                Width = Convert.ToDecimal(Data[11]);

            System.Decimal? Depth = null;
            if (Data[12] != null && Data[12].Length != 0)
                Depth = Convert.ToDecimal(Data[12]);

            System.Decimal? MaxWeight = null;
            if (Data[13] != null && Data[13].Length != 0)
                MaxWeight = Convert.ToDecimal(Data[13]);

            System.Boolean? IsStoped = null;
            if (Data[14] != null && Data[14].Length != 0)
                IsStoped = Convert.ToBoolean(Data[14]);

            System.String Keywords = null;
            if (Data[15] != null && Data[15].Length != 0)
                Keywords = Data[15];

            System.String MetaTitle = null;
            if (Data[16] != null && Data[16].Length != 0)
                MetaTitle = Data[16];

            System.String MetaDescription = null;
            if (Data[17] != null && Data[17].Length != 0)
                MetaDescription = Data[17];

            System.String MetaTags = null;
            if (Data[18] != null && Data[18].Length != 0)
                MetaTags = Data[18];

            System.String iPath = null;
            if (Data[19] != null && Data[19].Length != 0)
                iPath = Data[19];

            System.Int32? iLevel = null;
            if (Data[20] != null && Data[20].Length != 0)
                iLevel = Convert.ToInt32(Data[20]);

            System.Int32? iSub = null;
            if (Data[21] != null && Data[21].Length != 0)
                iSub = Convert.ToInt32(Data[21]);
                       
            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iWrm-Warehouses";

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

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);


            try
            {
                #region iWrm_Warehouses_Sp_Ins
                warehouses.iWrm_Warehouses_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   iUID,
                   Name,
                   Description,
                   WarehouseQID,
                   TypeQID,
                   ClassQID,
                   CategoryQID,
                   DegreeQID,
                   KeeperQID,
                   Hight,
                   Width,
                   Depth,
                   MaxWeight,
                   IsStoped,
                   Keywords,
                   MetaTitle,
                   MetaDescription,
                   MetaTags,
                   iPath,
                   iLevel,
                   iSub,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + warehouses.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetWarehouses(iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iWrm_Warehouses_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.String Name = null;
            if (Data[3] != null && Data[3].Length != 0)
                Name = Data[3];

            System.String Description = null;
            if (Data[4] != null && Data[4].Length != 0)
                Description = Data[4];

            System.Guid? WarehouseQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                WarehouseQID = new Guid(Data[5]);

            System.Guid? TypeQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                TypeQID = new Guid(Data[6]);

            System.Guid? ClassQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                ClassQID = new Guid(Data[7]);

            System.Guid? CategoryQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                CategoryQID = new Guid(Data[8]);

            System.Guid? DegreeQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                DegreeQID = new Guid(Data[9]);

            System.Guid? KeeperQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                KeeperQID = new Guid(Data[10]);

            System.Decimal? Hight = null;
            if (Data[11] != null && Data[11].Length != 0)
                Hight = Convert.ToDecimal(Data[11]);

            System.Decimal? Width = null;
            if (Data[12] != null && Data[12].Length != 0)
                Width = Convert.ToDecimal(Data[12]);

            System.Decimal? Depth = null;
            if (Data[13] != null && Data[13].Length != 0)
                Depth = Convert.ToDecimal(Data[13]);

            System.Decimal? MaxWeight = null;
            if (Data[14] != null && Data[14].Length != 0)
                MaxWeight = Convert.ToDecimal(Data[14]);

            System.Boolean? IsStoped = null;
            if (Data[15] != null && Data[15].Length != 0)
                IsStoped = Convert.ToBoolean(Data[15]);

            System.String Keywords = null;
            if (Data[16] != null && Data[16].Length != 0)
                Keywords = Data[16];

            System.String MetaTitle = null;
            if (Data[17] != null && Data[17].Length != 0)
                MetaTitle = Data[17];

            System.String MetaDescription = null;
            if (Data[18] != null && Data[18].Length != 0)
                MetaDescription = Data[18];

            System.String MetaTags = null;
            if (Data[19] != null && Data[19].Length != 0)
                MetaTags = Data[19];

            System.String iPath = null;
            if (Data[20] != null && Data[20].Length != 0)
                iPath = Data[20];

            System.Int32? iLevel = null;
            if (Data[21] != null && Data[21].Length != 0)
                iLevel = Convert.ToInt32(Data[21]);

            System.Int32? iSub = null;
            if (Data[22] != null && Data[22].Length != 0)
                iSub = Convert.ToInt32(Data[22]);

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iWrm-Warehouses";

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

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);


            try
            {
                #region iWrm_Warehouses_Sp_Upd
                warehouses.iWrm_Warehouses_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   iUID,
                   Name,
                   Description,
                   WarehouseQID,
                   TypeQID,
                   ClassQID,
                   CategoryQID,
                   DegreeQID,
                   KeeperQID,
                   Hight,
                   Width,
                   Depth,
                   MaxWeight,
                   IsStoped,
                   Keywords,
                   MetaTitle,
                   MetaDescription,
                   MetaTags,
                   iPath,
                   iLevel,
                   iSub,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + warehouses.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in warehouses.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in warehouses.Columns)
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
        public string iWrm_Warehouses_Sp_Del(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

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

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);


            try
            {
                warehouses.iWrm_Warehouses_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 iQID,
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

            TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iWrm].[Warehouses]", iQID, null, null, null, null,
                                                                              null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetWarehouses(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            System.Guid? WarehouseQID = null;
            System.Guid? TypeQID = null;
            System.Guid? ClassQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? DegreeQID = null;
            System.Guid? KeeperQID = null;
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

            iCore.Wrm.iWrm_Warehouses warehouses = new iCore.Wrm.iWrm_Warehouses(Hallmark);
            #region GetTransactions
            warehouses.iWrm_Warehouses_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             WarehouseQID,
             TypeQID,
             ClassQID,
             CategoryQID,
             DegreeQID,
             KeeperQID,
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


            foreach (System.Data.DataRow dr in warehouses.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in warehouses.Columns)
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
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "WarehouseQID": result = true; break;
                case "TypeQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "DegreeQID": result = true; break;
                case "KeeperQID": result = true; break;
                case "Hight": result = true; break;
                case "Width": result = true; break;
                case "Depth": result = true; break;
                case "MaxWeight": result = true; break;
                case "IsStoped": result = true; break;
                case "Keywords": result = true; break;
                case "MetaTitle": result = true; break;
                case "MetaDescription": result = true; break;
                case "MetaTags": result = true; break;
                case "iPath": result = true; break;
                case "iLevel": result = true; break;
                case "iSub": result = true; break;
                case "iAccountQID": result = true; break;
                case "WarehouseQID_Name": result = true; break;
                case "TypeQID_Description": result = true; break;
                case "ClassQID_Description": result = true; break;
                case "CategoryQID_Description": result = true; break;
                case "DegreeQID_Description": result = true; break;
                case "KeeperQID_Note": result = true; break;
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
