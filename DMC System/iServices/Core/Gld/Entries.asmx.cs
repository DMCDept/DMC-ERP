using ClosedXML.Excel;
using DocumentFormat.OpenXml.Spreadsheet;
using Newtonsoft.Json;
using NPOI.HSSF.UserModel; // XLS
using NPOI.SS.Formula.Functions;
using NPOI.SS.UserModel;
using NPOI.XSSF.UserModel; // XLSX
using System;
using System.Collections.Generic;
using System.Data;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Runtime.Remoting.Messaging;
using System.ServiceModel.Web;
using System.Text;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Security;
using System.Web.Services;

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
    public class Entries : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public string NoofRecord { get; private set; }

        public Entries()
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
            UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? ChartQID = null;
            if(Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? YearQID = null;
            if (Data[2].Length != 0)
                YearQID = new Guid(Data[2]);
            
            System.Guid? PeriodQID = null;
            if (Data[3].Length != 0)
                PeriodQID = new Guid(Data[3]);
            
            System.Guid? AccountantQID = null;
            if (Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

            System.Guid? ByAccountantQID = null;
            if (Data[5].Length != 0)
                ByAccountantQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AccountQID = null;
            if (Data[7].Length != 0)
                AccountQID = new Guid(Data[7]);

            System.Guid? AnalyticalQID = null;
            if (Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);

            System.Guid? AUnitQID = null;
            if (Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);

            System.Guid? ClassQID = null;
            if (Data[10].Length != 0)
                ClassQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);

            System.Guid? iAccountQID = null;
            if (Data[12].Length != 0)
                iAccountQID = new Guid(Data[12]);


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = entries.GetOrigin(
                    ChartQID,
                    iQID,
                    YearQID,
                    PeriodQID,
                    AccountantQID,
                    ByAccountantQID,
                    CurrencyQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
                    ClassQID,
                    CategoryQID,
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
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();

                    row.Add(dc.ColumnName, datastring);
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
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "YearQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "Date": result = true; break;
                case "Description": result = true; break;
                case "SystemDescription": result = true; break;
                case "AccountantQID": result = true; break;
                case "ByAccountantQID": result = true; break;
                case "IsConfirmed": result = true; break;
                case "CurrencyQID": result = true; break;
                case "AccountQID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "BankAccountQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "TotalDebit": result = true; break;
                case "TotalCredit": result = true; break;
                case "ValueDiff": result = true; break;
                case "IsClosed": result = true; break;
                case "ReferenceModule": result = true; break;
                case "ReferenceID": result = true; break;
                case "ReferenceDate": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangDescription": result = true; break;
                case "iLangSystemDescription": result = true; break;
                case "iLangReferenceModule": result = true; break;
                case "iLangReferenceID": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "iLangClassQID_Name": result = true; break;
                case "ChartQID_Name": result = true; break;
                case "iLangChartQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "iLangCategoryQID_Name": result = true; break;
                case "AccountantQID_Note": result = true; break;
                case "iLangAccountantQID_Note": result = true; break;
                case "ByAccountantQID_Note": result = true; break;
                case "iLangByAccountantQID_Note": result = true; break;
                case "YearQID_Name": result = true; break;
                case "iLangYearQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "iLangAnalyticalQID_Name": result = true; break;
                case "AUnitQID_Name": result = true; break;
                case "iLangAUnitQID_Name": result = true; break;
                case "AccountQID_Name": result = true; break;
                case "iLangAccountQID_Name": result = true; break;
                case "BankAccountQID_Description": result = true; break;
                case "iLangBankAccountQID_Description": result = true; break;
                case "TextAmount": result = true; break;
                case "Name": result = true; break;

                default: result = false; break;
            }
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
            UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? YearQID = null;
            if (Data[2].Length != 0)
                YearQID = new Guid(Data[2]);

            System.Guid? PeriodQID = null;
            if (Data[3].Length != 0)
                PeriodQID = new Guid(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

            System.Guid? ByAccountantQID = null;
            if (Data[5].Length != 0)
                ByAccountantQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AccountQID = null;
            if (Data[7].Length != 0)
                AccountQID = new Guid(Data[7]);

            System.Guid? AnalyticalQID = null;
            if (Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);

            System.Guid? AUnitQID = null;
            if (Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);

            System.Guid? ClassQID = null;
            if (Data[10].Length != 0)
                ClassQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);

            System.Guid? iAccountQID = null;
            if (Data[12].Length != 0)
                iAccountQID = new Guid(Data[12]);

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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                 entries.GetView(
                    ChartQID,
                    iQID,
                    YearQID,
                    PeriodQID,
                    AccountantQID,
                    ByAccountantQID,
                    CurrencyQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
                    ClassQID,
                    CategoryQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in entries.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in entries.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();

                    row.Add(dc.ColumnName, datastring);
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
        public string iGld_Ledger_Sp_Calculate(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? AccountQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                CurrencyQID = new Guid(Data[2]);

            System.Guid? AnalyticalQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                AUnitQID = new Guid(Data[4]);

            System.Guid? BankAccountQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                BankAccountQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Ledger_Sp_Calculate(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
             ref iMessageText
             );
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


            foreach (System.Data.DataRow dr in entries.Rows)
            {
                row = new Dictionary<string, string>();
       

                foreach (System.Data.DataColumn dc in entries.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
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


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
            
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? YearQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                YearQID = new Guid(Data[2]);

            System.Guid? PeriodQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                PeriodQID = new Guid(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

            System.Guid? ByAccountantQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                ByAccountantQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AccountQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                AccountQID = new Guid(Data[7]);

            System.Guid? AnalyticalQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);

            System.Guid? AUnitQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);

            System.Guid? ClassQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                ClassQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[12] != null && Data[12].Length != 0)
                Top = Data[12];

            System.String Where = null;
            if (Data[13] != null && Data[13].Length != 0)
                Where = Data[13];

            System.String Keyword = null;
            if (Data[14] != null && Data[14].Length != 0)
                Keyword = Data[14];

            System.String Order = null;
            if (Data[15] != null && Data[15].Length != 0)
                Order = Data[15];

            string Data_year = null;
            if (Data[16] != null && Data[16].Length != 0) //Data_year
                Data_year = Data[16];

            string Data_period = null;
            if (Data[17] != null && Data[17].Length != 0) //Data_period
                Data_period = Data[17];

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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);


            try
            {
                entries.iGld_Entries_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             YearQID,
             PeriodQID,
             AccountantQID,
             ByAccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             ClassQID,
             CategoryQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in entries.Rows)
            {
                row = new Dictionary<string, string>();
       

                foreach (System.Data.DataColumn dc in entries.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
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

            #region other Qry
            iCore.GLD.iGld_Fiscal_Years Fiscal_Years = new iCore.GLD.iGld_Fiscal_Years(Hallmark);
            iCore.GLD.iGld_Fiscal_Year_Periods Fiscal_Year_Periods = new iCore.GLD.iGld_Fiscal_Year_Periods(Hallmark);
            iCore.GLD.iGld_Accountants Accountants = new iCore.GLD.iGld_Accountants(Hallmark);

            #region Fiscal_Years
            bool AcceptFiscal_Years(string name)
            {
                bool resultFiscal_Years = false;
                switch (name)
                {
                    case "ChartQID": resultFiscal_Years = true; break;
                    case "iQID": resultFiscal_Years = true; break;
                    case "iUID": resultFiscal_Years = true; break;
                    case "Name": resultFiscal_Years = true; break;
                    case "FromDate": resultFiscal_Years = true; break;
                    case "ToDate": resultFiscal_Years = true; break;
                    case "IsClosed": resultFiscal_Years = true; break;
                    case "IsActivated": resultFiscal_Years = true; break;
                    case "iAccountQID": resultFiscal_Years = true; break;
                    case "iEntry": resultFiscal_Years = true; break;
                    case "iEntryTime": resultFiscal_Years = true; break;
                    case "iEntrySystem": resultFiscal_Years = true; break;
                    case "iEntryDevice": resultFiscal_Years = true; break;
                    case "iModify": resultFiscal_Years = true; break;
                    case "iModifyTime": resultFiscal_Years = true; break;
                    case "iModifySystem": resultFiscal_Years = true; break;
                    case "iModifyDevice": resultFiscal_Years = true; break;
                    case "iLangiUID": resultFiscal_Years = true; break;
                    case "iLangName": resultFiscal_Years = true; break;
                    case "ChartQID_Name": resultFiscal_Years = true; break;
                    case "iLangChartQID_Name": resultFiscal_Years = true; break;
                    case "iAccountQID_Name": resultFiscal_Years = true; break;
                    case "iLangiAccountQID_Name": resultFiscal_Years = true; break;
                    default: resultFiscal_Years = false; break;
                }
                return resultFiscal_Years;
            }

            Fiscal_Years.iGld_Fiscal_Years_Sp_Qry
                (ref iAffectedRowsNo
                ,iSession
                ,iLang
                ,ref iProcess
                ,ChartQID
                ,iQID
                ,iAccountQID
                ,iUser
                ,ref iMessage
                ,ref iMessageText
                ,Top
                , Data_year
                , null
                ,null);

            //JavaScriptSerializer JsFiscal_Years = new JavaScriptSerializer();
            List<Dictionary<string, string>> rowsy = new List<Dictionary<string, string>>();
            Dictionary<string, string> roww;


            foreach (System.Data.DataRow dr in Fiscal_Years.Rows)
            {
                roww = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fiscal_Years.Columns)
                {
                    if (!AcceptFiscal_Years(dc.ColumnName))
                        continue;
                    roww.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rowsy.Add(roww);
            }
            #endregion
            #region Fiscal_Year_Periods
            bool AcceptFiscal_Year_Periods(string name)
            {
                bool resultFiscal_Year_Periods = false;
                switch (name)
                {
                    case "ChartQID": resultFiscal_Year_Periods = true; break;
                    case "YearQID": resultFiscal_Year_Periods = true; break;
                    case "iQID": resultFiscal_Year_Periods = true; break;
                    case "iUID": resultFiscal_Year_Periods = true; break;
                    case "Name": resultFiscal_Year_Periods = true; break;
                    case "FromDate": resultFiscal_Year_Periods = true; break;
                    case "ToDate": resultFiscal_Year_Periods = true; break;
                    case "IsClosed": resultFiscal_Year_Periods = true; break;
                    case "IsActivated": resultFiscal_Year_Periods = true; break;
                    case "iAccountQID": resultFiscal_Year_Periods = true; break;
                    case "iEntry": resultFiscal_Year_Periods = true; break;
                    case "iEntryTime": resultFiscal_Year_Periods = true; break;
                    case "iEntrySystem": resultFiscal_Year_Periods = true; break;
                    case "iEntryDevice": resultFiscal_Year_Periods = true; break;
                    case "iModify": resultFiscal_Year_Periods = true; break;
                    case "iModifyTime": resultFiscal_Year_Periods = true; break;
                    case "iModifySystem": resultFiscal_Year_Periods = true; break;
                    case "iModifyDevice": resultFiscal_Year_Periods = true; break;
                    case "iLangiUID": resultFiscal_Year_Periods = true; break;
                    case "iLangName": resultFiscal_Year_Periods = true; break;
                    case "ChartQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iLangChartQID_Name": resultFiscal_Year_Periods = true; break;
                    case "YearQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iLangYearQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iAccountQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iLangiAccountQID_Name": resultFiscal_Year_Periods = true; break;
                    default: resultFiscal_Year_Periods = false; break;
                }
                return resultFiscal_Year_Periods;
            }

            try
            {
                Fiscal_Year_Periods.iGld_Fiscal_Year_Periods_Sp_Qry
                (
                 ref iAffectedRowsNo,iSession
                , iLang
                , ref iProcess
                , ChartQID
                , YearQID
                , iQID
                , iAccountQID
                , iUser
                , ref iMessage
                , ref iMessageText
                , Top
                , Data_period
                , null
                , null);

            if (iMessageText != null)
                iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
        }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

    //JavaScriptSerializer JSFiscal_Year_Periods = new JavaScriptSerializer();
    List<Dictionary<string, string>> rowsP = new List<Dictionary<string, string>>();
            Dictionary<string, string> rowZ;


            foreach (System.Data.DataRow dr in Fiscal_Year_Periods.Rows)
            {
                rowZ = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fiscal_Year_Periods.Columns)
                {
                    if (!AcceptFiscal_Year_Periods(dc.ColumnName))
                        continue;
                    rowZ.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rowsP.Add(rowZ);
            }
            #endregion

            #region NoOfRecordGrid
            int NoOfRecord = entries.iGld_Entries_Fn_Count(ChartQID, iQID);
            int? NoOfRecordGrid = rows.Count();
            //NoOfRecordGrid = rows.Count();
            var iAccountName = iAcc["Name"];
            #endregion
            #region ResultNoOfRecord
            int? ResultNoOfRecord = 0;
            entries.iGld_Entries_Sp_Qry_Count(ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            iQID,
            YearQID,
            PeriodQID,
            AccountantQID,
            ByAccountantQID,
            CurrencyQID,
            AccountQID,
            AnalyticalQID,
            AUnitQID,
            ClassQID,
            CategoryQID,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultNoOfRecord);
            #endregion
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\n\"NoOfRecord\":\"";
            result += NoOfRecord.ToString() + "\"";
            result += ",\n\"ResultNoOfRecord\":\"";
            result += ResultNoOfRecord.ToString() + "\"";
            result += ",\n\"NoOfRecordGrid\":\"";
            result += NoOfRecordGrid.ToString() + "\"";
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iYEAR\":";
            result += Js.Serialize(rowsy);
            result += ",\n\"iPeriod\":";
            result += Js.Serialize(rowsP);
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
            
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_closed_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? YearQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                YearQID = new Guid(Data[2]);

            System.Guid? PeriodQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                PeriodQID = new Guid(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                AccountantQID = new Guid(Data[4]);

            System.Guid? ByAccountantQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                ByAccountantQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AccountQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                AccountQID = new Guid(Data[7]);

            System.Guid? AnalyticalQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);

            System.Guid? AUnitQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);

            System.Guid? ClassQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                ClassQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[12] != null && Data[12].Length != 0)
                Top = Data[12];

            System.String Where = null;
            if (Data[13] != null && Data[13].Length != 0)
                Where = Data[13];

            System.String Keyword = null;
            if (Data[14] != null && Data[14].Length != 0)
                Keyword = Data[14];

            System.String Order = null;
            if (Data[15] != null && Data[15].Length != 0)
                Order = Data[15];

            string Data_year = null;
            if (Data[16] != null && Data[16].Length != 0) //Data_year
                Data_year = Data[16];

            string Data_period = null;
            if (Data[17] != null && Data[17].Length != 0) //Data_period
                Data_period = Data[17];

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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);


            try
            {
                entries.iGld_Entries_Sp_closed_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             YearQID,
             PeriodQID,
             AccountantQID,
             ByAccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             ClassQID,
             CategoryQID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in entries.Rows)
            {
                row = new Dictionary<string, string>();


                foreach (System.Data.DataColumn dc in entries.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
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

            #region other Qry
            iCore.GLD.iGld_Fiscal_Years Fiscal_Years = new iCore.GLD.iGld_Fiscal_Years(Hallmark);
            iCore.GLD.iGld_Fiscal_Year_Periods Fiscal_Year_Periods = new iCore.GLD.iGld_Fiscal_Year_Periods(Hallmark);
            iCore.GLD.iGld_Accountants Accountants = new iCore.GLD.iGld_Accountants(Hallmark);

            #region Fiscal_Years
            bool AcceptFiscal_Years(string name)
            {
                bool resultFiscal_Years = false;
                switch (name)
                {
                    case "ChartQID": resultFiscal_Years = true; break;
                    case "iQID": resultFiscal_Years = true; break;
                    case "iUID": resultFiscal_Years = true; break;
                    case "Name": resultFiscal_Years = true; break;
                    case "FromDate": resultFiscal_Years = true; break;
                    case "ToDate": resultFiscal_Years = true; break;
                    case "IsClosed": resultFiscal_Years = true; break;
                    case "IsActivated": resultFiscal_Years = true; break;
                    case "iAccountQID": resultFiscal_Years = true; break;
                    case "iEntry": resultFiscal_Years = true; break;
                    case "iEntryTime": resultFiscal_Years = true; break;
                    case "iEntrySystem": resultFiscal_Years = true; break;
                    case "iEntryDevice": resultFiscal_Years = true; break;
                    case "iModify": resultFiscal_Years = true; break;
                    case "iModifyTime": resultFiscal_Years = true; break;
                    case "iModifySystem": resultFiscal_Years = true; break;
                    case "iModifyDevice": resultFiscal_Years = true; break;
                    case "iLangiUID": resultFiscal_Years = true; break;
                    case "iLangName": resultFiscal_Years = true; break;
                    case "ChartQID_Name": resultFiscal_Years = true; break;
                    case "iLangChartQID_Name": resultFiscal_Years = true; break;
                    case "iAccountQID_Name": resultFiscal_Years = true; break;
                    case "iLangiAccountQID_Name": resultFiscal_Years = true; break;
                    default: resultFiscal_Years = false; break;
                }
                return resultFiscal_Years;
            }

            Fiscal_Years.iGld_Fiscal_Years_Sp_Qry
                (ref iAffectedRowsNo
                , iSession
                , iLang
                , ref iProcess
                , ChartQID
                , iQID
                , iAccountQID
                , iUser
                , ref iMessage
                , ref iMessageText
                , Top
                , Data_year
                , null
                , null);

            //JavaScriptSerializer JsFiscal_Years = new JavaScriptSerializer();
            List<Dictionary<string, string>> rowsy = new List<Dictionary<string, string>>();
            Dictionary<string, string> roww;


            foreach (System.Data.DataRow dr in Fiscal_Years.Rows)
            {
                roww = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fiscal_Years.Columns)
                {
                    if (!AcceptFiscal_Years(dc.ColumnName))
                        continue;
                    roww.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rowsy.Add(roww);
            }
            #endregion
            #region Fiscal_Year_Periods
            bool AcceptFiscal_Year_Periods(string name)
            {
                bool resultFiscal_Year_Periods = false;
                switch (name)
                {
                    case "ChartQID": resultFiscal_Year_Periods = true; break;
                    case "YearQID": resultFiscal_Year_Periods = true; break;
                    case "iQID": resultFiscal_Year_Periods = true; break;
                    case "iUID": resultFiscal_Year_Periods = true; break;
                    case "Name": resultFiscal_Year_Periods = true; break;
                    case "FromDate": resultFiscal_Year_Periods = true; break;
                    case "ToDate": resultFiscal_Year_Periods = true; break;
                    case "IsClosed": resultFiscal_Year_Periods = true; break;
                    case "IsActivated": resultFiscal_Year_Periods = true; break;
                    case "iAccountQID": resultFiscal_Year_Periods = true; break;
                    case "iEntry": resultFiscal_Year_Periods = true; break;
                    case "iEntryTime": resultFiscal_Year_Periods = true; break;
                    case "iEntrySystem": resultFiscal_Year_Periods = true; break;
                    case "iEntryDevice": resultFiscal_Year_Periods = true; break;
                    case "iModify": resultFiscal_Year_Periods = true; break;
                    case "iModifyTime": resultFiscal_Year_Periods = true; break;
                    case "iModifySystem": resultFiscal_Year_Periods = true; break;
                    case "iModifyDevice": resultFiscal_Year_Periods = true; break;
                    case "iLangiUID": resultFiscal_Year_Periods = true; break;
                    case "iLangName": resultFiscal_Year_Periods = true; break;
                    case "ChartQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iLangChartQID_Name": resultFiscal_Year_Periods = true; break;
                    case "YearQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iLangYearQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iAccountQID_Name": resultFiscal_Year_Periods = true; break;
                    case "iLangiAccountQID_Name": resultFiscal_Year_Periods = true; break;
                    default: resultFiscal_Year_Periods = false; break;
                }
                return resultFiscal_Year_Periods;
            }

            try
            {
                Fiscal_Year_Periods.iGld_Fiscal_Year_Periods_Sp_Qry
                (
                 ref iAffectedRowsNo, iSession
                , iLang
                , ref iProcess
                , ChartQID
                , YearQID
                , iQID
                , iAccountQID
                , iUser
                , ref iMessage
                , ref iMessageText
                , Top
                , Data_period
                , null
                , null);

                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            //JavaScriptSerializer JSFiscal_Year_Periods = new JavaScriptSerializer();
            List<Dictionary<string, string>> rowsP = new List<Dictionary<string, string>>();
            Dictionary<string, string> rowZ;


            foreach (System.Data.DataRow dr in Fiscal_Year_Periods.Rows)
            {
                rowZ = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fiscal_Year_Periods.Columns)
                {
                    if (!AcceptFiscal_Year_Periods(dc.ColumnName))
                        continue;
                    rowZ.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rowsP.Add(rowZ);
            }
            #endregion

            #region NoOfRecordGrid
            int NoOfRecord = entries.iGld_Entries_Fn_Count(ChartQID, iQID);
            int? NoOfRecordGrid = rows.Count();
            //NoOfRecordGrid = rows.Count();
            var iAccountName = iAcc["Name"];
            #endregion
            #region ResultNoOfRecord
            int? ResultNoOfRecord = 0;
            entries.iGld_Entries_Sp_Qry_Count(ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            iQID,
            YearQID,
            PeriodQID,
            AccountantQID,
            ByAccountantQID,
            CurrencyQID,
            AccountQID,
            AnalyticalQID,
            AUnitQID,
            ClassQID,
            CategoryQID,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultNoOfRecord);
            #endregion
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\n\"NoOfRecord\":\"";
            result += NoOfRecord.ToString() + "\"";
            result += ",\n\"ResultNoOfRecord\":\"";
            result += ResultNoOfRecord.ToString() + "\"";
            result += ",\n\"NoOfRecordGrid\":\"";
            result += NoOfRecordGrid.ToString() + "\"";
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iYEAR\":";
            result += Js.Serialize(rowsy);
            result += ",\n\"iPeriod\":";
            result += Js.Serialize(rowsP);
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Confirm(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Confirm(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             AccountantQID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
              ref iMessageText);
                //iMessageText = "The Entry Has been Confirmed ";
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entries_Qry(ChartQID, iQID);
            result += "\n}";

            return result;
           

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[3].Length != 0)
                iQID = new Guid(Data[3]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[3].Length != 0)
                PeriodQID = new Guid(Data[3]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

            System.Guid? ByAccountantQID = null;
            if (Data[3].Length != 0)
                ByAccountantQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? ClassQID = null;
            if (Data[3].Length != 0)
                ClassQID = new Guid(Data[3]);

            System.Guid? CategoryQID = null;
            if (Data[3].Length != 0)
                CategoryQID = new Guid(Data[3]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

           

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];


            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];

            System.Int32? NoOfRecords = null;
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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            try
            {
                entries.iGld_Entries_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             YearQID,
             PeriodQID,
             AccountantQID,
             ByAccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             ClassQID,
             CategoryQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Where,
             Keyword,
             ref NoOfRecords);
                iMessageText = "Number of effected rows is " + NoOfRecords.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";

            return NoOfRecords.ToString();

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Ins(string[] Credential, string[] Data)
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

            //UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.Guid? YearQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.DateTime? eDate = null;
            if (Data[5] != null && Data[5].Length != 0)
                eDate = Convert.ToDateTime(Data[5]);
            else eDate = DateTime.Now;

            System.String Description = null;
            if (Data[6] != null && Data[6].Length != 0)
                Description = Data[6];

            System.String SystemDescription = null;
            if (Data[7] != null && Data[7].Length != 0)
                SystemDescription = Data[7];

            System.Guid? AccountantQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                AccountantQID = new Guid(Data[8]);

            System.Guid? ByAccountantQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                ByAccountantQID = new Guid(Data[9]);

            System.Boolean? IsConfirmed = null;
            if (Data[10] != null && Data[10].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[10]);

            System.Guid? CurrencyQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                CurrencyQID = new Guid(Data[11]);

            System.Guid? AccountQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                    AccountQID = new Guid(Data[12]);

            System.Guid? AnalyticalQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                AnalyticalQID = new Guid(Data[13]);

            System.Guid? AUnitQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                AUnitQID = new Guid(Data[14]);

            System.Guid? BankAccountQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                BankAccountQID = new Guid(Data[15]);

            System.Guid? ClassQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                ClassQID = new Guid(Data[16]);

            System.Guid? CategoryQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                CategoryQID = new Guid(Data[17]);

            System.Decimal? TotalDebit = null;
            if (Data[18] != null && Data[18].Length != 0)
                TotalDebit = Convert.ToDecimal(Data[18]);

            System.Decimal? TotalCredit = null;
            if (Data[19] != null && Data[19].Length != 0)
                TotalCredit = Convert.ToDecimal(Data[19]);

            System.Decimal? ValueDiff = null;
            if (Data[20] != null && Data[20].Length != 0)
                ValueDiff = Convert.ToDecimal(Data[20]);

            System.Boolean? IsClosed = null;
            if (Data[21] != null && Data[21].Length != 0)
                IsClosed = Convert.ToBoolean(Data[21]);

           System.String ReferenceModule = null;
            if (Data[22] != null && Data[22].Length != 0)
                ReferenceModule = Data[22];

           System.String ReferenceID = null;
            if (Data[23] != null && Data[23].Length != 0)
                ReferenceID = Data[6];

            System.DateTime? ReferenceDate = null;
            if (Data[24] != null && Data[24].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[24]);
            else ReferenceDate = DateTime.Now;

            System.Guid? iAccountQID = null;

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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entries";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ref  iQID,
             "1",
             YearQID,
             PeriodQID,
             eDate,
             Description,
             SystemDescription,
             AccountantQID,
             ByAccountantQID,
             false,
             null,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             null,
             null,
             null,
             TotalDebit,
             TotalCredit,
             ValueDiff,
             false,
             ReferenceModule,
             ReferenceID,
             ReferenceDate,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref  iMessage,
            ref  iMessageText);
                iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entries_Qry(ChartQID, iQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Upd(string[] Credential, string[] Data)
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
           // UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ChartQIDOld = null;
            if (Data[1] != null && Data[1].Length != 0)
                ChartQIDOld = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Guid? iQIDOld = null;
            if (Data[3] != null && Data[3].Length != 0)
                iQIDOld = new Guid(Data[3]);

            System.String iUID = null;
            if (Data[4] != null && Data[4].Length != 0)
                iUID = Data[4];

            System.Guid? YearQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                YearQID = new Guid(Data[5]);

            System.Guid? PeriodQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                PeriodQID = new Guid(Data[6]);

            System.DateTime? eDate = null;
            if (Data[7] != null && Data[7].Length != 0)
                eDate = Convert.ToDateTime(Data[7]);

            System.String Description = null;
            if (Data[8] != null && Data[8].Length != 0)
                Description = Data[8];

            System.String SystemDescription = null;
            if (Data[9] != null && Data[9].Length != 0)
                SystemDescription = Data[9];

            System.Guid? AccountantQID = null;
            if (Data[10] != null && Data[10].Length != 0)
                AccountantQID = new Guid(Data[10]);

            System.Guid? ByAccountantQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                ByAccountantQID = new Guid(Data[11]);

            System.Boolean? IsConfirmed = null;
            if (Data[12] != null && Data[12].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[12]);

            System.Guid? CurrencyQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);

            System.Guid? AccountQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                AccountQID = new Guid(Data[14]);

            System.Guid? AnalyticalQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                AnalyticalQID = new Guid(Data[15]);

            System.Guid? AUnitQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                AUnitQID = new Guid(Data[16]);

            System.Guid? BankAccountQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                BankAccountQID = new Guid(Data[17]);

            System.Guid? ClassQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                ClassQID = new Guid(Data[18]);

            System.Guid? CategoryQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                CategoryQID = new Guid(Data[19]);

            System.Decimal? TotalDebit = null;
            if (Data[20] != null && Data[20].Length != 0)
                TotalDebit = Convert.ToDecimal(Data[20]);

            System.Decimal? TotalCredit = null;
            if (Data[21] != null && Data[21].Length != 0)
                TotalCredit = Convert.ToDecimal(Data[21]);

            System.Decimal? ValueDiff = null;
            if (Data[22] != null && Data[22].Length != 0)
                ValueDiff = Convert.ToDecimal(Data[22]);

            System.Boolean? IsClosed = null;
            if (Data[23] != null && Data[23].Length != 0)
                IsClosed = Convert.ToBoolean(Data[23]);

            System.String ReferenceModule = null;
            if (Data[24] != null && Data[24].Length != 0)
                ReferenceModule = Data[24];

            System.String ReferenceID = null;
            if (Data[25] != null && Data[25].Length != 0)
                ReferenceID = Data[25];

            System.DateTime? ReferenceDate = null;
            if (Data[26] != null && Data[26].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[26]);
            else ReferenceDate = DateTime.Now;

            System.Guid? iAccountQID = null;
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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "DMS-iGld-Entries";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            try
            {
                entries.iGld_Entries_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
             iQID,
             iQIDOld,
             iUID,
             YearQID,
             PeriodQID,
             eDate,
             Description,
             SystemDescription,
             AccountantQID,
             ByAccountantQID,
             IsConfirmed,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassQID,
             CategoryQID,
             TotalDebit,
             TotalCredit,
             ValueDiff,
             IsClosed,
             ReferenceModule,
             ReferenceID,
             ReferenceDate,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser, 
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entries_Qry(ChartQID, iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Sp_Upd_Value(string[] Credential, string[] Data)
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
            // UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ChartQIDOld = null;
            if (Data[1] != null && Data[1].Length != 0)
                ChartQIDOld = new Guid(Data[1]);

            System.Guid? EntryQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                EntryQID = new Guid(Data[2]);

            System.Guid? EntryQIDOld = null;
            if (Data[3] != null && Data[3].Length != 0)
                EntryQIDOld = new Guid(Data[3]);

            System.Int32? DetailID = null;
            if (Data[4] != null && Data[4].Length != 0)
                DetailID = System.Int32.Parse(Data[4]);

            System.Int32? DetailIDOld = null;
            if (Data[5] != null && Data[5].Length != 0)
                DetailIDOld = System.Int32.Parse(Data[5]);

            System.Guid? AccountQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                AccountQID = new Guid(Data[6]);

            System.Decimal? Value = null;
            if (Data[7] != null && Data[7].Length != 0)
                Value = Convert.ToDecimal(Data[7]);


            System.Decimal? LocalValue = null;
            if (Data[8] != null && Data[8].Length != 0)
                LocalValue = Convert.ToDecimal(Data[8]);


            System.Decimal? ImpactValue = null;
            if (Data[9] != null && Data[9].Length != 0)
                ImpactValue = Convert.ToDecimal(Data[9]);


            System.Decimal? ImpactLocalValue = null;
            if (Data[10] != null && Data[10].Length != 0)
                ImpactLocalValue = Convert.ToDecimal(Data[10]);



            System.String Description = null;

            if (Data[11] != null && Data[11].Length != 0)
                Description = Data[11];

            System.String SystemDescription = null;
            if (Data[12] != null && Data[12].Length != 0)
                SystemDescription = Data[12];


            System.Guid? iAccountQID = null;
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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "DMS-iGld-Entries";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            try
            {
                entries.iGld_Entry_Details_Sp_Upd_Value(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
             EntryQID,
             EntryQIDOld,
             DetailID,
             DetailIDOld,
             AccountQID,
             Value,
             LocalValue,
             ImpactValue,
             ImpactLocalValue,
             Description,
             SystemDescription,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText);

               iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entries_Qry(ChartQID, EntryQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Register_Upd(string[] Credential, string[] Data)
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
            //UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ChartQIDOld = null;
            if (Data[1] != null && Data[1].Length != 0)
                ChartQIDOld = new Guid(Data[1]);

            System.Guid? iQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iQID = new Guid(Data[2]);

            System.Guid? iQIDOld = null;
            if (Data[3] != null && Data[3].Length != 0)
                iQIDOld = new Guid(Data[3]);

            System.Guid? AccountQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                AccountQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            //System.DateTime? eDate = DateTime.Now;
            System.DateTime? eDate = DateTime.Now;
            if (Data[6] != null && Data[6].Length != 0)             
                {
                    string[] date = Data[6].Split('/');
                    try
                    {
                     
                        int d = Convert.ToInt32(date[1]);
                        int m = Convert.ToInt32(date[0]);
                        string year = date[2];
                        int y = Convert.ToInt32(year);
                    eDate = new DateTime(y, m, d);
                    }
                    catch
                    {
                        var message = "Your Date Format is Wrong";
                        result = "{\"iClass\":\"Failure\", \"iMessage\":\"" + message + "\",\n";

                    }
                }
            //eDate = Convert.ToDateTime(Data[6]);

            System.String Description = null;
            if (Data[7] != null && Data[7].Length != 0)
                Description = Data[7];

            System.Guid? iAccountQID = null;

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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);


            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "DMS-iGld-Entries-Register";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Register_Upd(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
             iQID,
             iQIDOld,
             AccountQID,
             CurrencyQID,
             eDate,
             Description,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in entries.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in entries.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();

                    row.Add(dc.ColumnName, datastring);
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
        public string iGld_Entries_Del(string[] Credential, string[] Data)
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
            // UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            try
            {
                entries.iGld_Entries_Sp_Del(
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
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
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in entries.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in entries.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();

                    row.Add(dc.ColumnName, datastring);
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
        public string iGld_Entries_Rebalance(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            try
            {
                entries.iGld_Entries_Sp_Rebalance(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             iAccountQID,
             ref iMessage,
             ref iMessageText);
                iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entries_Qry(ChartQID, iQID);
            result += "\n}";

            return result;


        }

        string Get_iGld_Entries_Qry(System.Guid? ChartQID, System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            //System.Guid? ChartQID = null;
            //System.Guid? iQID = null;
            System.Guid? YearQID = null;
            System.Guid? PeriodQID = null;
            System.Guid? AccountantQID = null;
            System.Guid? ByAccountantQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AccountQID = null;

            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Guid? ClassQID = null;

            System.Guid? CategoryQID = null;

            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            entries.iGld_Entries_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             YearQID,
             PeriodQID,
             AccountantQID,
             ByAccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             ClassQID,
             CategoryQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in entries.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in entries.Columns)
                {

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if ((dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))&& !dc.ColumnName.Contains("ValueText"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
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

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Sp_Unconfirm(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Unconfirm(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             AccountantQID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
              ref iMessageText);
                //iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;


        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Sp_Acquire(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Acquire(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             AccountantQID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
             ref iMessageText);
                //iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;


        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Sp_Archive(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Archive(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             AccountantQID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
              ref iMessageText);
                //iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";


            return result;


        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Sp_Reverse(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? NewQID = null;
            if (Data[2].Length != 0)
                NewQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

            System.DateTime? eDate = null;
            if (Data[4] != null && Data[4].Length != 0)
                eDate = Convert.ToDateTime(Data[4]);
            else eDate = DateTime.Now;

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Reverse(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             ref NewQID,
             AccountantQID,
             eDate,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
              ref iMessageText);
               //iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;


        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Sp_Copy(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Guid? EntryQID = null;
            if (Data[2].Length != 0)
                EntryQID = new Guid(Data[2]);

            System.Guid? AccountantQID = null;
            if (Data[3].Length != 0)
                AccountantQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Sp_Copy(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             ref EntryQID,
             AccountantQID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
              ref iMessageText);
                //iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;


        }





        //[WebMethod(EnableSession = true)]
        //[WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        //[ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        //public string iGld_Entries_Import_Log_FromCSV(string[] Credential, string ChartQID, string FileName, string FileData)
        //{
        //    string result = "";
        //    #region Security
        //    string MachineName = HttpContext.Current.Server.MachineName;

        //    iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

        //    string ClientHallmark = Credential[0];
        //    string ClientMachineName = Credential[1];
        //    string UserName = Credential[2].Trim();
        //    iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

        //    if (!validateClient.IsValidated())
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
        //        return result;
        //    }


        //    try
        //    {
        //        if (!validateClient.IsUserValidated())
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }

        //    try
        //    {
        //        ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
        //        ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
        //        UserName = Credential[2].Trim();
        //        UserName = low.Decrypt(UserName, Hallmark);

        //        if (UserName != HttpContext.Current.User.Identity.Name)
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }

        //    //UserName = low.Decrypt(UserName);
        //    #endregion

        //    try
        //    {
        //        Guid? chartQID = null;
        //        if (!string.IsNullOrEmpty(ChartQID))
        //            chartQID = new Guid(ChartQID);

        //        byte[] fileBytes = Convert.FromBase64String(FileData);

        //        // ما نستخدمش using عشان ما يتقفلش بدري
        //        MemoryStream ms = new MemoryStream(fileBytes);

        //        IWorkbook workbook;
        //        if (Path.GetExtension(FileName).ToLower() == ".xls")
        //            workbook = new HSSFWorkbook(ms);   // Excel 97-2003
        //        else
        //            workbook = new XSSFWorkbook(ms);  // Excel 2007+

        //        ISheet sheet = workbook.GetSheetAt(0); // أول شيت
        //        int rowCount = sheet.LastRowNum;

        //        // إنشاء كائن DAL
        //        iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);
        //        Guid? iQID = Guid.NewGuid();

        //        for (int row = 1; row <= rowCount; row++) // 1 = تخطي الهيدر (0)
        //        {
        //            IRow currentRow = sheet.GetRow(row);
        //            if (currentRow == null) continue;

        //            string safe(int col) => currentRow.GetCell(col)?.ToString().Trim() ?? "";

        //            decimal? valDr = decimal.TryParse(safe(6), out var tmp1) ? tmp1 : (decimal?)null;
        //            decimal? exchDr = decimal.TryParse(safe(7), out var tmp2) ? tmp2 : (decimal?)null;
        //            decimal? valCr = decimal.TryParse(safe(14), out var tmp3) ? tmp3 : (decimal?)null;
        //            decimal? exchCr = decimal.TryParse(safe(15), out var tmp4) ? tmp4 : (decimal?)null;
        //            DateTime? Date = DateTime.TryParse(safe(16), out var tmp5) ? tmp5 : (DateTime?)DateTime.Now;

        //            int? iProcess = null;
        //            int? iMessage = null;
        //            string iMessageText = null;
        //            System.Guid? iAccountQID = null;
        //            System.Data.DataRow iAcc;

        //            if (HttpContext.Current.Session["iAcc"] == null)
        //            {
        //                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
        //                return result;
        //            }
        //            else
        //            {
        //                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
        //            }

        //            iAccountQID = (Guid)iAcc["iQID"];

        //            entries.iGld_Entries_Import_Log_Sp_Ins(
        //                null,                 // iSession
        //                "en",                 // iLang
        //                ref iProcess,         // iProcess
        //                chartQID,             // ChartQID
        //                ref iQID,             // iQID
        //                null,                 // SID
        //                null,        // iUID
        //                FileName,             // FileName
        //                "/Uploads/" + FileName, // FilePath
        //                safe(0),              // AccountDr
        //                safe(1),              // AccountDrName
        //                safe(2),              // AnalyticalDr
        //                safe(3),              // AUnitDr
        //                safe(4),              // CurrencyDr
        //                safe(5),                 // BankAccountDr
        //                valDr,                // ValueDr
        //                exchDr,               // ExchangeRateDr
        //                safe(8),              // AccountCr
        //                safe(9),              // AccountCrName
        //                safe(10),             // AnalyticalCr
        //                safe(11),             // AUnitCr
        //                safe(12),             // CurrencyCr
        //                safe(13),                 // BankAccountCr
        //                valCr,                // ValueCr
        //                exchCr,               // ExchangeRateCr
        //                                      // DateTime.Now,         // Date
        //                Date,         // Date
        //                "Imported from Excel",// Description
        //                safe(18),             // SystemDescription
        //                "",                   // Note
        //                iAccountQID,                 // iAccounQID
        //                UserName,        // iEntry
        //                DateTime.Now,         // iEntryTime
        //                "DMS-iGld-Entries-Import",   // iEntrySystem
        //                HttpContext.Current.Request.UserHostAddress, // iEntryDevice
        //                UserName,        // iUser
        //                ref iMessage,         // iMessage
        //                ref iMessageText      // iMessageText
        //            );
        //        }

        //        // نعمل Dispose بعد ما نخلص
        //        ms.Dispose();

        //        result = "{\"iClass\":\"Success\", \"iMessage\":\"Excel imported successfully\"}";
        //    }
        //    catch (Exception ex)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + ex.Message + "\"}";
        //    }

        //    return result;
        //}
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Import_Log_FromCSV(string[] Credential, string ChartQID, string FileName, string FileData)
        {
            string result = "";
            List<object> results = new List<object>();

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {ClientHallmark}" });
            }

            try
            {
                if (!validateClient.IsUserValidated())
                {
                    return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Security {UserName}." });
                }
            }
            catch (Exception e)
            {
                return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {e.Message}" });
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Security {UserName}." });
                }
            }
            catch (Exception e)
            {
                return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {e.Message}" });
            }
            #endregion

            try
            {
                Guid? chartQID = null;
               if (!string.IsNullOrEmpty(ChartQID))
                   chartQID = new Guid(ChartQID);

                byte[] fileBytes = Convert.FromBase64String(FileData);
                using (MemoryStream ms = new MemoryStream(fileBytes))
                {
                    IWorkbook workbook;
                    string ext = Path.GetExtension(FileName).ToLower();

                    if (ext == ".xls")
                        workbook = new HSSFWorkbook(ms);   // Excel 97-2003
                    else if (ext == ".xlsx")
                        workbook = new XSSFWorkbook(ms);   // Excel 2007+
                    else
                        return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Unsupported file type {ext}" });

                    ISheet sheet = null;

                    try {
                        sheet = workbook.GetSheetAt(0);
                    }
                    catch (Exception ex)
                    {
                        return JsonConvert.SerializeObject(new { iClass = "Danger", 
                            iMessage = ex.Message
                        });
                    }

                    int rowCount = sheet.LastRowNum;

                    // تحقق من السيشن
                    if (HttpContext.Current.Session["iAcc"] == null)
                        return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = "Session expired or iAcc not set" });

                    Guid? iAccountQID = (Guid)((DataRow)HttpContext.Current.Session["iAcc"])["iQID"];
                    Guid? iQID = Guid.NewGuid();

                    iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

                    for (int row = 1; row <= rowCount; row++) // تخطي الهيدر
                    {
                        IRow currentRow = sheet.GetRow(row);
                        if (currentRow == null) continue;

                        try
                        {
                            string safe(int col) => currentRow.GetCell(col)?.ToString().Trim() ?? "";

                            decimal? valDr = decimal.TryParse(safe(6), out var tmp1) ? tmp1 : (decimal?)null;
                            decimal? exchDr = decimal.TryParse(safe(7), out var tmp2) ? tmp2 : (decimal?)null;
                            decimal? valCr = decimal.TryParse(safe(14), out var tmp3) ? tmp3 : (decimal?)null;
                            decimal? exchCr = decimal.TryParse(safe(15), out var tmp4) ? tmp4 : (decimal?)null;
                            DateTime? Date = DateTime.TryParse(safe(16), out var tmp5) ? tmp5 : DateTime.Now;

                            int? iProcess = null;
                            int? iMessage = null;
                            string iMessageText = null;

                            entries.iGld_Entries_Import_Log_Sp_Ins(
                                null, "en", ref iProcess, chartQID, ref iQID,
                                null, null, FileName, "/Uploads/" + FileName,
                                safe(0), safe(1), safe(2), safe(3), safe(4), safe(5),
                                valDr, exchDr,
                                safe(8), safe(9), safe(10), safe(11), safe(12), safe(13),
                                valCr, exchCr,
                                Date,
                                "Imported from Excel",
                                safe(18),
                                "",
                                iAccountQID,
                                UserName,
                                DateTime.Now,
                                "DMS-iGld-Entries-Import",
                                HttpContext.Current.Request.UserHostAddress,
                                UserName,
                                ref iMessage,
                                ref iMessageText
                            );

                            results.Add(new
                            {
                                Row = row + 1,
                                Status = "Success",
                                DbMessage = string.IsNullOrEmpty(iMessageText) ? "Inserted successfully" : iMessageText
                            });
                        }
                        catch (Exception exRow)
                        {
                            results.Add(new
                            {
                                Row = row + 1,
                                Status = "Failed",
                                ErrorMessage = exRow.ToString()
                            });
                        }
                    }
                }

                result = JsonConvert.SerializeObject(new
                {
                    iClass = "Completed",
                    iMessage = "Import finished with results",
                    iData = results
                });
            }
            catch (Exception ex)
            {
                // رجع الايرور كامل
                result = JsonConvert.SerializeObject(new
                {
                    iClass = "Danger",
                    iMessage = "Fatal Error: " + ex.ToString()
                });
            }

            return result;
        }


        //[WebMethod(EnableSession = true)]
        //[WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        //[ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        //public string iGld_Entries_Import_Log_FromCSV_Singel(string[] Credential, string ChartQID, string FileName, string FileData)
        //{
        //    string result = "";
        //    List<object> results = new List<object>();

        //    #region Security
        //    string MachineName = HttpContext.Current.Server.MachineName;
        //    iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

        //    string ClientHallmark = Credential[0];
        //    string ClientMachineName = Credential[1];
        //    string UserName = Credential[2].Trim();
        //    iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

        //    if (!validateClient.IsValidated())
        //    {
        //        return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {ClientHallmark}" });
        //    }

        //    try
        //    {
        //        if (!validateClient.IsUserValidated())
        //        {
        //            return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Security {UserName}." });
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {e.Message}" });
        //    }

        //    try
        //    {
        //        ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
        //        ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
        //        UserName = low.Decrypt(UserName, Hallmark);

        //        if (UserName != HttpContext.Current.User.Identity.Name)
        //        {
        //            return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Security {UserName}." });
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {e.Message}" });
        //    }
        //    #endregion

        //    try
        //    {
        //        Guid? chartQID = null;
        //        if (!string.IsNullOrEmpty(ChartQID))
        //            chartQID = new Guid(ChartQID);

        //        byte[] fileBytes = Convert.FromBase64String(FileData);
        //        using (MemoryStream ms = new MemoryStream(fileBytes))
        //        {
        //            IWorkbook workbook;
        //            string ext = Path.GetExtension(FileName).ToLower();

        //            if (ext == ".xls")
        //                workbook = new HSSFWorkbook(ms);   // Excel 97-2003
        //            else if (ext == ".xlsx")
        //                workbook = new XSSFWorkbook(ms);   // Excel 2007+
        //            else
        //                return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Unsupported file type {ext}" });

        //            ISheet sheet = null;

        //            try
        //            {
        //                sheet = workbook.GetSheetAt(0);
        //            }
        //            catch (Exception ex)
        //            {
        //                return JsonConvert.SerializeObject(new
        //                {
        //                    iClass = "Danger",
        //                    iMessage = ex.Message
        //                });
        //            }

        //            int rowCount = sheet.LastRowNum;

        //            // تحقق من السيشن
        //            if (HttpContext.Current.Session["iAcc"] == null)
        //                return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = "Session expired or iAcc not set" });

        //            Guid? iAccountQID = (Guid)((DataRow)HttpContext.Current.Session["iAcc"])["iQID"];
        //            Guid? iQID = Guid.NewGuid();

        //            iCore.GLD.iGld_Entries entries1 = new iCore.GLD.iGld_Entries(Hallmark);

        //            for (int row = 1; row <= rowCount; row++) // تخطي الهيدر
        //            {
        //                IRow currentRow = sheet.GetRow(row);
        //                if (currentRow == null) continue;

        //                try
        //                {
        //                    string safe(int col) => currentRow.GetCell(col)?.ToString().Trim() ?? "";

        //                    decimal? valDr = decimal.TryParse(safe(6), out var tmp1) ? tmp1 : (decimal?)null;
        //                    decimal? exchDr = decimal.TryParse(safe(7), out var tmp2) ? tmp2 : (decimal?)null;
        //                    decimal? valCr = decimal.TryParse(safe(14), out var tmp3) ? tmp3 : (decimal?)null;
        //                    decimal? exchCr = decimal.TryParse(safe(15), out var tmp4) ? tmp4 : (decimal?)null;
        //                    DateTime? Date = DateTime.TryParse(safe(16), out var tmp5) ? tmp5 : DateTime.Now;

        //                    int? iProcess = null;
        //                    int iAffectedRowsNo = 0;
        //                    int? iMessage = null;
        //                    string iMessageText = null;

        //                    entries1.iGld_Entries_Import_Log_Sp_Ins_Singel(
        //                      ref iAffectedRowsNo, null, "en", ref iProcess, ref chartQID, ref iQID,
        //                        null, null, FileName, "/Uploads/" + FileName,
        //                        safe(0), safe(1), safe(2), safe(3), safe(4), safe(5),
        //                        valDr, exchDr,
        //                        safe(8), safe(9), safe(10), safe(11), safe(12), safe(13),
        //                        valCr, exchCr,
        //                        Date,
        //                        "Imported from Excel Singel",
        //                        safe(18),
        //                        "",
        //                        iAccountQID,
        //                        UserName,
        //                        DateTime.Now,
        //                        "DMS-iGld-Entries-Import",
        //                        HttpContext.Current.Request.UserHostAddress,
        //                        UserName,
        //                        ref iMessage,
        //                        ref iMessageText
        //                    );

        //                    results.Add(new
        //                    {
        //                        Row = row + 1,
        //                        Status = "Success",
        //                        DbMessage = string.IsNullOrEmpty(iMessageText) ? "Inserted successfully" : iMessageText
        //                    });
        //                }
        //                catch (Exception exRow)
        //                {
        //                    results.Add(new
        //                    {
        //                        Row = row + 1,
        //                        Status = "Failed",
        //                        ErrorMessage = exRow.ToString()
        //                    });
        //                }
        //            }
        //        }

        //        result = JsonConvert.SerializeObject(new
        //        {
        //            iClass = "Completed",
        //            iMessage = "Import finished with results",
        //            iData = results
        //        });
        //    }
        //    catch (Exception ex)
        //    {
        //        // رجع الايرور كامل
        //        result = JsonConvert.SerializeObject(new
        //        {
        //            iClass = "Danger",
        //            iMessage = "Fatal Error: " + ex.ToString()
        //        });
        //    }

        //    //  entries.iGld_Entries_Import_Log_Sp_Ins_Create(
        //    // تعريف DAL object قبل اللوب
        //    iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);
        //    IWorkbook workbook1;
        //    string ext = Path.GetExtension(FileName).ToLower();

        //    if (ext == ".xls")
        //        workbook1 = new HSSFWorkbook(ms);   // Excel 97-2003
        //    else if (ext == ".xlsx")
        //        workbook1 = new XSSFWorkbook(ms);   // Excel 2007+
        //    else


        //        ISheet sheet1 = null;


        //    try
        //    {
        //        sheet1 = workbook.GetSheetAt(0);
        //    }
        //    catch (Exception ex)
        //    {
        //        return JsonConvert.SerializeObject(new
        //        {
        //            iClass = "Danger",
        //            iMessage = ex.Message
        //        });
        //    }
        //    int rowCount1 = sheet1.LastRowNum;

        //    for (int row = 1; row <= rowCount1; row++) // تخطي الهيدر
        //    {
        //        IRow currentRow = sheet1.GetRow(row);
        //        if (currentRow == null) continue;

        //        // تعريف المتغيرات المطلوبة
        //        int iAffectedRowsNo = 0;
        //        int? iProcess = null;
        //        int? iMessage = null;
        //        string iMessageText = null;

        //        Guid? chartQID = null;
        //        if (!string.IsNullOrEmpty(ChartQID))
        //            chartQID = new Guid(ChartQID);

        //        Guid? iQID = Guid.NewGuid();
        //        Guid? iAccountQID = (Guid)((DataRow)HttpContext.Current.Session["iAcc"])["iQID"];

        //        try
        //        {
        //            entries.iGld_Entries_Import_Log_Sp_Ins_Create(
        //                ref iAffectedRowsNo,
        //                null,                   // iSession
        //                "en",                   // iLang
        //                ref iProcess,
        //                ref chartQID,
        //                iQID,
        //                iAccountQID,
        //                UserName,               // iEntry
        //                DateTime.Now,           // iEntryTime
        //                HttpContext.Current.Server.MachineName,         // iEntrySystem
        //                HttpContext.Current.Request.UserHostAddress,    // iEntryDevice
        //                UserName,               // iUser
        //                ref iMessage,
        //                ref iMessageText
        //            );

        //            results.Add(new
        //            {
        //                Row = row + 1,
        //                Status = "Success",
        //                DbMessage = string.IsNullOrEmpty(iMessageText) ? "Inserted successfully" : iMessageText
        //            });
        //        }
        //        catch (Exception exDal)
        //        {
        //            results.Add(new
        //            {
        //                Row = row + 1,
        //                Status = "Failed",
        //                ErrorMessage = "DAL Error: " + exDal.ToString()
        //            });
        //        }
        //    }

        //    return result;
        //}

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entries_Import_Log_FromCSV_Singel(string[] Credential, string ChartQID, string FileName, string FileData)
        {
            string result = "";
            List<object> results = new List<object>();

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
                return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {ClientHallmark}" });

            try
            {
                if (!validateClient.IsUserValidated())
                    return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Security {UserName}." });
            }
            catch (Exception e)
            {
                return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {e.Message}" });
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                    return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Security {UserName}." });
            }
            catch (Exception e)
            {
                return JsonConvert.SerializeObject(new { iClass = "Warning", iMessage = $"Error in application {e.Message}" });
            }
            #endregion

            try
            {
                Guid? chartQID = null;
                if (!string.IsNullOrEmpty(ChartQID))
                    chartQID = new Guid(ChartQID);

                byte[] fileBytes = Convert.FromBase64String(FileData);

                using (MemoryStream ms = new MemoryStream(fileBytes))
                {
                    IWorkbook workbook;
                    string ext = Path.GetExtension(FileName).ToLower();

                    if (ext == ".xls")
                        workbook = new HSSFWorkbook(ms);
                    else if (ext == ".xlsx")
                        workbook = new XSSFWorkbook(ms);
                    else
                        return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = $"Unsupported file type {ext}" });

                    ISheet sheet = workbook.GetSheetAt(0);
                    int rowCount = sheet.LastRowNum;

                    if (HttpContext.Current.Session["iAcc"] == null)
                        return JsonConvert.SerializeObject(new { iClass = "Danger", iMessage = "Session expired or iAcc not set" });

                    Guid? iAccountQID = (Guid)((DataRow)HttpContext.Current.Session["iAcc"])["iQID"];
                    iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);
                    Guid? iQID = Guid.NewGuid();

                    // ⬇️ Loop على الصفوف
                    for (int row = 1; row <= rowCount; row++)
                    {
                        IRow currentRow = sheet.GetRow(row);
                        if (currentRow == null) continue;

                        int iAffectedRowsNo = 0;
                        int? iProcess = null;
                        int? iMessage = null;
                        string iMessageText = null;

                        try
                        {
                            // ✨ استدعاء Sp_Ins_Singel
                            entries.iGld_Entries_Import_Log_Sp_Ins_Singel(
                                ref iAffectedRowsNo,
                                null, "en", ref iProcess, ref chartQID, ref iQID,
                                null, null, FileName, "/Uploads/" + FileName,
                                currentRow.GetCell(0)?.ToString(),
                                currentRow.GetCell(1)?.ToString(),
                                currentRow.GetCell(2)?.ToString(),
                                currentRow.GetCell(3)?.ToString(),
                                currentRow.GetCell(4)?.ToString(),
                                currentRow.GetCell(5)?.ToString(),
                                decimal.TryParse(currentRow.GetCell(6)?.ToString(), out var valDr) ? valDr : (decimal?)null,
                                decimal.TryParse(currentRow.GetCell(7)?.ToString(), out var exchDr) ? exchDr : (decimal?)null,
                                currentRow.GetCell(8)?.ToString(),
                                currentRow.GetCell(9)?.ToString(),
                                currentRow.GetCell(10)?.ToString(),
                                currentRow.GetCell(11)?.ToString(),
                                currentRow.GetCell(12)?.ToString(),
                                currentRow.GetCell(13)?.ToString(),
                                decimal.TryParse(currentRow.GetCell(14)?.ToString(), out var valCr) ? valCr : (decimal?)null,
                                decimal.TryParse(currentRow.GetCell(15)?.ToString(), out var exchCr) ? exchCr : (decimal?)null,
                                DateTime.TryParse(currentRow.GetCell(16)?.ToString(), out var date) ? date : DateTime.Now,
                                currentRow.GetCell(17)?.ToString(),
                                currentRow.GetCell(18)?.ToString(),
                                "",
                                iAccountQID,
                                UserName,
                                DateTime.Now,
                                "DMS-iGld-Entries-Import",
                                HttpContext.Current.Request.UserHostAddress,
                                UserName,
                                ref iMessage,
                                ref iMessageText
                            );

                            results.Add(new
                            {
                                Row = row + 1,
                                Status = "Success",
                                DbMessage = string.IsNullOrEmpty(iMessageText) ? "Inserted successfully" : iMessageText
                            });
                        }
                        catch (Exception exRow)
                        {
                            results.Add(new
                            {
                                Row = row + 1,
                                Status = "Failed",
                                ErrorMessage = "DAL Error (Singel): " + exRow.ToString()
                            });
                        }
                    }

                    // ⬇️ بعد ما تخلص كل الصفوف: استدعاء Sp_Ins_Create
                    try
                    {
                        int iAffectedRowsNo = 0;
                        int? iProcess = null;
                        int? iMessage = null;
                        string iMessageText = null;
                       // Guid? iQID = null;
                       //      Guid? iQID = Guid.NewGuid();

                       entries.iGld_Entries_Import_Log_Sp_Ins_Create(
                            ref iAffectedRowsNo,
                            null, "en", ref iProcess,
                            ref chartQID, iQID,
                            iAccountQID,
                            UserName, DateTime.Now,
                            HttpContext.Current.Server.MachineName,
                            HttpContext.Current.Request.UserHostAddress,
                            UserName,
                            ref iMessage,
                            ref iMessageText
                        );

                        results.Add(new
                        {
                            Row = -1,
                            Status = "Summary",
                            DbMessage = "Sp_Ins_Create executed successfully: " + (iMessageText ?? "OK")
                        });
                    }
                    catch (Exception exCreate)
                    {
                        results.Add(new
                        {
                            Row = -1,
                            Status = "Failed",
                            ErrorMessage = "DAL Error (Create): " + exCreate.ToString()
                        });
                    }
                }

                result = JsonConvert.SerializeObject(new
                {
                    iClass = "Completed",
                    iMessage = "Import finished with results",
                    iData = results
                });
            }
            catch (Exception ex)
            {
                result = JsonConvert.SerializeObject(new
                {
                    iClass = "Danger",
                    iMessage = "Fatal Error: " + ex.ToString()
                });
            }

            return result;
        }

        //[WebMethod(EnableSession = true)]
        //[WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        //[ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        //public string iGld_Entries_Import_Log_FromCSV(string[] Credential, string ChartQID, string FileName, string FileData)
        //{
        //    string result = "";
        //    List<object> results = new List<object>(); // لتجميع نتائج كل صف

        //    #region Security
        //    string MachineName = HttpContext.Current.Server.MachineName;

        //    iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

        //    string ClientHallmark = Credential[0];
        //    string ClientMachineName = Credential[1];
        //    string UserName = Credential[2].Trim();
        //    iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

        //    if (!validateClient.IsValidated())
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
        //        return result;
        //    }


        //    try
        //    {
        //        if (!validateClient.IsUserValidated())
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }

        //    try
        //    {
        //        ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
        //        ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
        //        UserName = Credential[2].Trim();
        //        UserName = low.Decrypt(UserName, Hallmark);

        //        if (UserName != HttpContext.Current.User.Identity.Name)
        //        {
        //            result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
        //            return result;
        //        }
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
        //        return result;
        //    }

        //    //UserName = low.Decrypt(UserName);
        //    #endregion

        //    try
        //    {
        //        Guid? chartQID = null;
        //        if (!string.IsNullOrEmpty(ChartQID))
        //            chartQID = new Guid(ChartQID);

        //        byte[] fileBytes = Convert.FromBase64String(FileData);
        //        MemoryStream ms = new MemoryStream(fileBytes);

        //        IWorkbook workbook;
        //        if (Path.GetExtension(FileName).ToLower() == ".xls")
        //            workbook = new HSSFWorkbook(ms);   // Excel 97-2003
        //        else
        //            workbook = new XSSFWorkbook(ms);  // Excel 2007+

        //        ISheet sheet = workbook.GetSheetAt(0);
        //        int rowCount = sheet.LastRowNum;

        //        iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);
        //        Guid? iQID = Guid.NewGuid();

        //        for (int row = 1; row <= rowCount; row++) // 1 = تخطي الهيدر
        //        {
        //            IRow currentRow = sheet.GetRow(row);
        //            if (currentRow == null) continue;

        //            try
        //            {
        //                string safe(int col) => currentRow.GetCell(col)?.ToString().Trim() ?? "";

        //                decimal? valDr = decimal.TryParse(safe(6), out var tmp1) ? tmp1 : (decimal?)null;
        //                decimal? exchDr = decimal.TryParse(safe(7), out var tmp2) ? tmp2 : (decimal?)null;
        //                decimal? valCr = decimal.TryParse(safe(14), out var tmp3) ? tmp3 : (decimal?)null;
        //                decimal? exchCr = decimal.TryParse(safe(15), out var tmp4) ? tmp4 : (decimal?)null;
        //                DateTime? Date = DateTime.TryParse(safe(16), out var tmp5) ? tmp5 : DateTime.Now;

        //                int? iProcess = null;
        //                int? iMessage = null;
        //                string iMessageText = null;
        //                Guid? iAccountQID = (Guid)((DataRow)HttpContext.Current.Session["iAcc"])["iQID"];

        //                entries.iGld_Entries_Import_Log_Sp_Ins(
        //                    null, "en", ref iProcess, chartQID, ref iQID,
        //                    null, null, FileName, "/Uploads/" + FileName,
        //                    safe(0), safe(1), safe(2), safe(3), safe(4), safe(5),
        //                    valDr, exchDr,
        //                    safe(8), safe(9), safe(10), safe(11), safe(12), safe(13),
        //                    valCr, exchCr,
        //                    Date,
        //                    "Imported from Excel",
        //                    safe(18),
        //                    "",
        //                    iAccountQID,
        //                    UserName,
        //                    DateTime.Now,
        //                    "DMS-iGld-Entries-Import",
        //                    HttpContext.Current.Request.UserHostAddress,
        //                    UserName,
        //                    ref iMessage,
        //                    ref iMessageText
        //                );
        //                // ✅ إظهار رسالة البروسيدجر
        //                results.Add(new
        //                {
        //                    Row = row + 1,
        //                    Status = "Success",
        //                    DbMessage = string.IsNullOrEmpty(iMessageText) ? "Inserted successfully" : iMessageText
        //                });
        //            }
        //            catch (Exception exRow)
        //            {
        //                // ❌ لو حصل خطأ
        //                results.Add(new
        //                {
        //                    Row = row + 1,
        //                    Status = "Failed",
        //                    ErrorMessage = exRow.Message
        //                });

        //            }
        //        }

        //        ms.Dispose();

        //        result = JsonConvert.SerializeObject(new
        //        {
        //            iClass = "Completed",
        //            iMessage = "Import finished with results",
        //            iData = results
        //        });
        //    }
        //    catch (Exception ex)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + ex.Message + "\"}";
        //    }

        //    return result;
        //}

        public string iGld_Entries_Import_Log_Sp_Ins(string[] Credential, string v, string[] Data)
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

            //UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? iQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2] != null && Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.String iUID = null;
            if (Data[3] != null && Data[3].Length != 0)
                iUID = Data[3];


            System.String FileName = null;
            if (Data[4] != null && Data[4].Length != 0)
                FileName = Data[4];


            System.String FilePath = null;
            if (Data[5] != null && Data[5].Length != 0)
                FilePath = Data[5];


            System.String AccountDr = null;
            if (Data[6] != null && Data[6].Length != 0)
                AccountDr = Data[6];


            System.String AccountDrName = null;
            if (Data[7] != null && Data[7].Length != 0)
                AccountDrName = Data[7];


            System.String AnalyticalDr = null;
            if (Data[8] != null && Data[8].Length != 0)
                AnalyticalDr = Data[8];


            System.String AUnitDr = null;
            if (Data[9] != null && Data[9].Length != 0)
                AUnitDr = Data[9];


            System.String CurrencyDr = null;
            if (Data[10] != null && Data[10].Length != 0)
                CurrencyDr = Data[10];


            System.String BankAccountDr = null;
            if (Data[11] != null && Data[11].Length != 0)
                BankAccountDr = Data[11];


            System.Decimal? ValueDr = null;
            if (Data[12] != null && Data[12].Length != 0)
                ValueDr = Convert.ToDecimal(Data[12]);


            System.Decimal? ExchangeRateDr = null;
            if (Data[13] != null && Data[13].Length != 0)
                ExchangeRateDr = Convert.ToDecimal(Data[13]);



            System.String AccountCr = null;
            if (Data[14] != null && Data[14].Length != 0)
                AccountCr = Data[14];


            System.String AccountCrName = null;
            if (Data[15] != null && Data[15].Length != 0)
                AccountCrName = Data[15];


            System.String AnalyticalCr = null;
            if (Data[16] != null && Data[16].Length != 0)
                AnalyticalCr = Data[16];


            System.String AUnitCr = null;
            if (Data[17] != null && Data[17].Length != 0)
                AUnitCr = Data[17];


            System.String CurrencyCr = null;
            if (Data[18] != null && Data[18].Length != 0)
                CurrencyCr = Data[18];


            System.String BankAccountCr = null;
            if (Data[19] != null && Data[19].Length != 0)
                BankAccountCr = Data[19];


            System.Decimal? ValueCr = null;
            if (Data[20] != null && Data[20].Length != 0)
                ValueCr = Convert.ToDecimal(Data[20]);


            System.Decimal? ExchangeRateCr = null;
            if (Data[21] != null && Data[21].Length != 0)
                ExchangeRateCr = Convert.ToDecimal(Data[21]);


            System.DateTime? Date = null;
            if (Data[22] != null && Data[22].Length != 0)
                Date = Convert.ToDateTime(Data[22]);
            else Date = DateTime.Now;

            System.String Description = null;
            if (Data[23] != null && Data[23].Length != 0)
                Description = Data[23];

            System.String SystemDescription = null;
            if (Data[24] != null && Data[24].Length != 0)
                SystemDescription = Data[24];

            System.String Note = null;
            if (Data[25] != null && Data[25].Length != 0)
                Description = Data[25];

            System.Guid? iAccountQID = null;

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

            iCore.GLD.iGld_Entries entries = new iCore.GLD.iGld_Entries(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entries";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                entries.iGld_Entries_Import_Log_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
              ChartQID,
             ref iQID,
             SID,
             iUID,
             FileName,
             FilePath,
             AccountDr,
             AccountDrName,
             AnalyticalDr,
             AUnitDr,
             CurrencyDr,
             BankAccountDr,
             ValueDr,
             ExchangeRateDr,
             AccountCr,
             AccountCrName,
             AnalyticalCr,
             AUnitCr,
             CurrencyCr,
             BankAccountCr,
             ValueCr,
             ExchangeRateCr,
             Date,
             Description,
             SystemDescription,
             Note,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                //iMessageText = "Number of effected rows is " + entries.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entries_Qry(ChartQID, iQID);
            result += "\n}";

            return result;
        }




    }
}
