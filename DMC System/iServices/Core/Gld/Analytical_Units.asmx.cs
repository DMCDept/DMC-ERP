using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Account_Analytical_Units
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Analytical_Units : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Analytical_Units()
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[1].Length != 0)
                AnalyticalQID = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Guid? ParentUnitQID = null;
            if (Data[3].Length != 0)
                ParentUnitQID = new Guid(Data[3]);

            System.Guid? ClosingAccountQID = null;
            if (Data[4].Length != 0)
                ClosingAccountQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            if (Data[5].Length != 0)
                iAccountQID = new Guid(Data[5]);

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

            iCore.GLD.iGld_Analytical_Units analytical_Units = new iCore.GLD.iGld_Analytical_Units(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = analytical_Units.GetOrigin(
                ChartQID,
                AnalyticalQID,
                iQID,
                ParentUnitQID,
                ClosingAccountQID,
                iAccountQID); iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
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

        bool Accept(string name)
        {
            bool resultAnalytical_Units = false;
            switch (name)
            {
                case "ChartQID": resultAnalytical_Units = true; break;
                case "AnalyticalQID": resultAnalytical_Units = true; break;
                case "iQID": resultAnalytical_Units = true; break;
                case "ID": resultAnalytical_Units = true; break;
                case "iUID": resultAnalytical_Units = true; break;
                case "Name": resultAnalytical_Units = true; break;
                case "Description": resultAnalytical_Units = true; break;
                case "ProjectID": resultAnalytical_Units = true; break;
                case "ContractNumber": resultAnalytical_Units = true; break;
                case "ContractDate": resultAnalytical_Units = true; break;
                case "StartDate": resultAnalytical_Units = true; break;
                case "CurrencyQID": resultAnalytical_Units = true; break;
                case "CurrencyQID_Name": resultAnalytical_Units = true; break;
                case "Budget": resultAnalytical_Units = true; break;
                case "LocalBudget": resultAnalytical_Units = true; break;
                case "Exchange": resultAnalytical_Units = true; break;
                case "ExchangeValue": resultAnalytical_Units = true; break;
                case "ParentUnitQID": resultAnalytical_Units = true; break;
                case "ClosingAccountQID": resultAnalytical_Units = true; break;
                case "IsActive": resultAnalytical_Units = true; break;
                case "iLevel": resultAnalytical_Units = true; break;
                case "iSub": resultAnalytical_Units = true; break;
                case "iPath": resultAnalytical_Units = true; break;
                case "iAccountQID": resultAnalytical_Units = true; break;
                case "iEntry": resultAnalytical_Units = true; break;
                case "iEntryTime": resultAnalytical_Units = true; break;
                case "iEntrySystem": resultAnalytical_Units = true; break;
                case "iEntryDevice": resultAnalytical_Units = true; break;
                case "iModify": resultAnalytical_Units = true; break;
                case "iModifyTime": resultAnalytical_Units = true; break;
                case "iModifySystem": resultAnalytical_Units = true; break;
                case "iModifyDevice": resultAnalytical_Units = true; break;
                case "iLangiUID": resultAnalytical_Units = true; break;
                case "iLangName": resultAnalytical_Units = true; break;
                case "iLangDescription": resultAnalytical_Units = true; break;
                case "iLangiPath": resultAnalytical_Units = true; break;
                case "ChartQID_Name": resultAnalytical_Units = true; break;
                case "iLangChartQID_Name": resultAnalytical_Units = true; break;
                case "iEntry_Name": resultAnalytical_Units = true; break;
                case "iLangiEntry_Name": resultAnalytical_Units = true; break;
                case "AnalyticalQID_Name": resultAnalytical_Units = true; break;
                case "iLangAnalyticalQID_Name": resultAnalytical_Units = true; break;
                case "ParentUnitQID_Name": resultAnalytical_Units = true; break;
                case "iLangParentUnitQID_Name": resultAnalytical_Units = true; break;
                case "ClosingAccount_Name": resultAnalytical_Units = true; break;
                case "iLangClosingAccount_Name": resultAnalytical_Units = true; break;
                default: resultAnalytical_Units = false; break;
            }
            return resultAnalytical_Units;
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[1].Length != 0)
                AnalyticalQID = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Guid? ParentUnitQID = null;
            if (Data[3].Length != 0)
                ParentUnitQID = new Guid(Data[3]);

            System.Guid? ClosingAccountQID = null;
            if (Data[4].Length != 0)
                ClosingAccountQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            if (Data[5].Length != 0)
                iAccountQID = new Guid(Data[5]);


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

            iCore.GLD.iGld_Analytical_Units analytical_Units = new iCore.GLD.iGld_Analytical_Units(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = analytical_Units.GetView(
                ChartQID,
                AnalyticalQID,
                iQID,
                ParentUnitQID,
                ClosingAccountQID,
                iAccountQID);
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
        public string iGld_Analytical_Units_Qry(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                AnalyticalQID = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Guid? ParentUnitQID = null;
            if (Data[3].Length != 0)
                ParentUnitQID = new Guid(Data[3]);

            System.Guid? ClosingAccountQID = null;
            if (Data[4].Length != 0)
                ClosingAccountQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[5].Length != 0)
                Top = Data[5];

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];


            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];


            System.String Order = null;
            if (Data[8].Length != 0)
                Order = Data[8];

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

            iCore.GLD.iGld_Analytical_Units analytical_Units = new iCore.GLD.iGld_Analytical_Units(Hallmark);

            try
            {
                analytical_Units.iGld_Analytical_Units_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             AnalyticalQID,
             iQID,
             ParentUnitQID,
             ClosingAccountQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in analytical_Units.Columns)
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
        public string iGld_Analytical_Units_Sp_Ins(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                AnalyticalQID = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Int32? ID = null;
            if (Data[3].Length != 0)
                ID = Convert.ToInt32(Data[3]);

            System.String iUID = null;
            if (Data[4].Length != 0)
                iUID = Data[4];

            System.String Name = null;
            if (Data[5].Length != 0)
                Name = Data[5];

            System.String Description = null;
            if (Data[6].Length != 0)
                Description = Data[6];

            System.String ProjectID = null;
            if (Data[7].Length != 0)
                ProjectID = Data[7];

            System.String ContractNumber = null;
            if (Data[8].Length != 0)
                ContractNumber = Data[8];

            System.DateTime? ContractDate = null;
            if (Data[9].Length != 0)
                ContractDate = Convert.ToDateTime(Data[9]);

            System.DateTime? StartDate = null;
            if (Data[10].Length != 0)
                StartDate = Convert.ToDateTime(Data[10]);

            System.Guid? CurrencyQID = null;
            if (Data[11].Length != 0)
                CurrencyQID = new Guid(Data[11]);

            System.Decimal? Budget = null;
            if (Data[12].Length != 0)
                Budget = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalBudget = null;
            if (Data[13].Length != 0)
                LocalBudget = Convert.ToDecimal(Data[13]);

            System.Int16? Exchange = null;
            if (Data[14].Length != 0)
                Exchange = Convert.ToInt16(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Guid? ParentUnitQID = null;
            if (Data[16].Length != 0)
                ParentUnitQID = new Guid(Data[16]);

            System.Guid? ClosingAccountQID = null;
            if (Data[17].Length != 0)
                ClosingAccountQID = new Guid(Data[17]);

            System.Boolean? IsActive = null;
            if (Data[18].Length != 0)
                IsActive = Convert.ToBoolean(Data[18]);

            System.Int32? iLevel = null;
            if (Data[19].Length != 0)
                iLevel = Convert.ToInt32(Data[19]);

            System.Boolean? iSub = null;
            if (Data[20].Length != 0)
                iSub = Convert.ToBoolean(Data[20]);

            System.String iPath = null;
            if (Data[21].Length != 0)
                iPath = Data[21];



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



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

            iCore.GLD.iGld_Analytical_Units analytical_Units = new iCore.GLD.iGld_Analytical_Units(Hallmark);

            try
            {
                analytical_Units.iGld_Analytical_Units_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             AnalyticalQID,
             ref iQID,
             ID,
             iUID,
             Name,
             Description,
             ProjectID,
             ContractNumber,
             ContractDate,
             StartDate,
             CurrencyQID,
             Budget,
             LocalBudget,
             Exchange,
             ExchangeValue,
             ParentUnitQID,
             ClosingAccountQID,
             IsActive,
             iLevel,
             iSub,
             iPath,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
             ref iMessageText
             );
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


            foreach (System.Data.DataRow dr in analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in analytical_Units.Columns)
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
        public string iGld_Analytical_Units_Sp_Upd(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                AnalyticalQID = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Int32? ID = null;
            if (Data[3].Length != 0)
                ID = Convert.ToInt32(Data[3]);

            System.String iUID = null;
            if (Data[4].Length != 0)
                iUID = Data[4];

            System.String Name = null;
            if (Data[5].Length != 0)
                Name = Data[5];

            System.String Description = null;
            if (Data[6].Length != 0)
                Description = Data[6];


            System.String ProjectID = null;
            if (Data[7].Length != 0)
                ProjectID = Data[7];

            System.String ContractNumber = null;
            if (Data[8].Length != 0)
                ContractNumber = Data[8];

            System.DateTime? ContractDate = null;
            if (Data[9].Length != 0)
                ContractDate = Convert.ToDateTime(Data[9]);

            System.DateTime? StartDate = null;
            if (Data[10].Length != 0)
                StartDate = Convert.ToDateTime(Data[10]);

            System.Guid? CurrencyQID = null;
            if (Data[11].Length != 0)
                CurrencyQID = new Guid(Data[11]);

            System.Decimal? Budget = null;
            if (Data[12].Length != 0)
                Budget = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalBudget = null;
            if (Data[13].Length != 0)
                LocalBudget = Convert.ToDecimal(Data[13]);

            System.Int16? Exchange = null;
            if (Data[14].Length != 0)
                Exchange = Convert.ToInt16(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Guid? ParentUnitQID = null;
            if (Data[16].Length != 0)
                ParentUnitQID = new Guid(Data[16]);

            System.Guid? ClosingAccountQID = null;
            if (Data[17].Length != 0)
                ClosingAccountQID = new Guid(Data[17]);

            System.Boolean? IsActive = null;
            if (Data[18].Length != 0)
                IsActive = Convert.ToBoolean(Data[18]);

            System.Int32? iLevel = null;
            if (Data[19].Length != 0)
                iLevel = Convert.ToInt32(Data[19]);

            System.Boolean? iSub = null;
            if (Data[20].Length != 0)
                iSub = Convert.ToBoolean(Data[20]);

            System.String iPath = null;
            if (Data[21].Length != 0)
                iPath = Data[21];



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "Gld-Analytical_Units";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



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

            iCore.GLD.iGld_Analytical_Units analytical_Units = new iCore.GLD.iGld_Analytical_Units(Hallmark);

            try
            {
                analytical_Units.iGld_Analytical_Units_Sp_Upd(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQID,
             AnalyticalQID,
             AnalyticalQID,
             iQID,
             iQID,
             ID,
             iUID,
             Name,
             Description,
             ProjectID,
             ContractNumber,
             ContractDate,
             StartDate,
             CurrencyQID,
             Budget,
             LocalBudget,
             Exchange,
             ExchangeValue,
             ParentUnitQID,
             ClosingAccountQID,
             IsActive,
             iLevel,
             iSub,
             iPath,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
             ref iMessageText
             );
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


            foreach (System.Data.DataRow dr in analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in analytical_Units.Columns)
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
        public string iGld_Analytical_Units_Sp_Del(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                AnalyticalQID = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2].Length != 0)
                iQID = new Guid(Data[2]);


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;
            System.Int32? iReference = null;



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

            iCore.GLD.iGld_Analytical_Units analytical_Units = new iCore.GLD.iGld_Analytical_Units(Hallmark);

            try
            {
                #region iGld_Sp_Upd  
                analytical_Units.iGld_Analytical_Units_Sp_Del(

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ChartQID,
                                                    AnalyticalQID,
                                                    iQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    iDeleteRelatedData,
                                                    iReference);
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


            foreach (System.Data.DataRow dr in analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in analytical_Units.Columns)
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


        string Get_GLD_Att_AnalyticalUnit_Qry(System.Guid? ChartQID, System.Guid? iQID, System.Guid? AnalyticalQID, System.Guid? ParentUnitQID, System.Guid? ClosingAccountQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;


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

            iCore.GLD.iGld_Analytical_Units analytical_Units = new iCore.GLD.iGld_Analytical_Units(Hallmark);


            try
            {
                analytical_Units.iGld_Analytical_Units_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    ChartQID,
                    AnalyticalQID,
                    iQID,
                    ParentUnitQID,
                    ClosingAccountQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in analytical_Units.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in analytical_Units.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

    }
}
