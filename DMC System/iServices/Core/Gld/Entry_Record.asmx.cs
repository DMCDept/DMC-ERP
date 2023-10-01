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
    /// Summary description for Entry_Record
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
     [System.Web.Script.Services.ScriptService]
    public class Entry_Record : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public string NoofRecord { get; private set; }

        public Entry_Record()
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

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? ChartQID = null;
            if (Data[1].Length != 0)
                ChartQID = new Guid(Data[1]);          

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

            System.Guid? BankAccountQID = null;
            if (Data[10].Length != 0)
                BankAccountQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? iAccountQID = null;
            if (Data[13].Length != 0)
                iAccountQID = new Guid(Data[13]);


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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Entry_Record.GetOrigin(
                    iQID,
                    ChartQID,                    
                    YearQID,
                    PeriodQID,
                    AccountantQID,
                    ByAccountantQID,
                    CurrencyQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
                    BankAccountQID,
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
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? ChartQID = null;
            if (Data[1].Length != 0)
                ChartQID = new Guid(Data[1]);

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

            System.Guid? BankAccountQID = null;
            if (Data[10].Length != 0)
                BankAccountQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? iAccountQID = null;
            if (Data[13].Length != 0)
                iAccountQID = new Guid(Data[13]);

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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                Entry_Record.GetView(
                    iQID,
                   ChartQID,                   
                   YearQID,
                   PeriodQID,
                   AccountantQID,
                   ByAccountantQID,
                   CurrencyQID,
                   AccountQID,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
                   ClassQID,
                   CategoryQID,
                   iAccountQID);
                iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Record.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Record.Columns)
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
        public string iGld_Entry_Record_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[1].Length != 0)
                ChartQID = new Guid(Data[1]);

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

            System.Guid? BankAccountQID = null;
            if (Data[10].Length != 0)
                BankAccountQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[13] != null && Data[13].Length != 0)
                Top = Data[13];

            System.String Where = null;
            if (Data[14] != null && Data[14].Length != 0)
                Where = Data[14];

            System.String Keyword = null;
            if (Data[15] != null && Data[15].Length != 0)
                Keyword = Data[15];

            System.String Order = null;
            if (Data[16] != null && Data[16].Length != 0)
                Order = Data[16];

            string Data_year = null;
            if (Data[17] != null && Data[17].Length != 0) //Data_year
                Data_year = Data[17];

            string Data_period = null;
            if (Data[18] != null && Data[18].Length != 0) //Data_period
                Data_period = Data[18];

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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);


            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
              iQID,
             ChartQID,            
             YearQID,
             PeriodQID,
             AccountantQID,
             ByAccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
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


            foreach (System.Data.DataRow dr in Entry_Record.Rows)
            {
                row = new Dictionary<string, string>();


                foreach (System.Data.DataColumn dc in Entry_Record.Columns)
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
            int NoOfRecord = Entry_Record.iGld_Entry_Record_Fn_Count(iQID);
            int? NoOfRecordGrid = rows.Count();
            //NoOfRecordGrid = rows.Count();
            var iAccountName = iAcc["Name"];
            #endregion
            #region ResultNoOfRecord
            int? ResultNoOfRecord = 0;
            Entry_Record.iGld_Entry_Record_Sp_Qry_Count(ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,            
            iQID,
            ChartQID,
            YearQID,
            PeriodQID,
            AccountantQID,
            ByAccountantQID,
            CurrencyQID,
            AccountQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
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

        /******************************************************* uncreated functions ********************************************************************************************/
        /*
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Record_closed_Qry(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);


            try
            {
                Entry_Record.iGld_Entry_Record_Sp_closed_Qry(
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


            foreach (System.Data.DataRow dr in Entry_Record.Rows)
            {
                row = new Dictionary<string, string>();


                foreach (System.Data.DataColumn dc in Entry_Record.Columns)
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
            iCore.Gld.iGld_Fiscal_Years Fiscal_Years = new iCore.Gld.iGld_Fiscal_Years(Hallmark);
            iCore.Gld.iGld_Fiscal_Year_Periods Fiscal_Year_Periods = new iCore.Gld.iGld_Fiscal_Year_Periods(Hallmark);
            iCore.Gld.iGld_Accountants Accountants = new iCore.Gld.iGld_Accountants(Hallmark);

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
            int NoOfRecord = Entry_Record.iGld_Entry_Record_Fn_Count(ChartQID, iQID);
            int? NoOfRecordGrid = rows.Count();
            //NoOfRecordGrid = rows.Count();
            var iAccountName = iAcc["Name"];
            #endregion
            #region ResultNoOfRecord
            int? ResultNoOfRecord = 0;
            Entry_Record.iGld_Entry_Record_Sp_Qry_Count(ref iAffectedRowsNo,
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
        public string iGld_Entry_Record_Confirm(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Confirm(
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
            result += Get_iGld_Entry_Record_Qry(iQID);
            result += "\n}";

            return result;


        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Record_Qry_Count(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Qry_Count(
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
        public string iGld_Entry_Record_Register_Upd(string[] Credential, string[] Data)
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

            System.DateTime? eDate = DateTime.Now;
            //if (Data[6] != null && Data[6].Length != 0)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);


            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "DMS-iGld-Entry_Record-Register";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Register_Upd(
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
                iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Record.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Record.Columns)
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
        public string iGld_Entry_Record_Sp_Unconfirm(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Unconfirm(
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
                //iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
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
        public string iGld_Entry_Record_Sp_Acquire(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Acquire(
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
                //iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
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
        public string iGld_Entry_Record_Sp_Archive(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Archive(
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
                //iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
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
        public string iGld_Entry_Record_Sp_Reverse(string[] Credential, string[] Data)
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
            if (Data[1].Length != 0)
                NewQID = new Guid(Data[1]);

            System.Guid? AccountantQID = null;
            if (Data[2].Length != 0)
                AccountantQID = new Guid(Data[2]);

            System.DateTime? eDate = null;
            if (Data[3] != null && Data[3].Length != 0)
                eDate = Convert.ToDateTime(Data[3]);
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entryies";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Reverse(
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
                //iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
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
        public string iGld_Entry_Record_Rebalance(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Rebalance(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             iQID,
             iAccountQID,
             ref iMessage,
             ref iMessageText);
                iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entry_Record_Qry(iQID);
            result += "\n}";

            return result;


        }
        */

        /***************************************************************************************************************************************************/
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Record_Ins(string[] Credential, string[] Data)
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

           
            System.Guid? iQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String Flag = null;
            if (Data[1] != null && Data[1].Length != 0)
                Flag = Data[1];

            System.Guid? RecordAccountantQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                RecordAccountantQID = new Guid(Data[2]);

            System.DateTime? RecordDateTime = null;
            if (Data[3] != null && Data[3].Length != 0)
                RecordDateTime = Convert.ToDateTime(Data[3]);
            else RecordDateTime = DateTime.Now;

            System.Guid? ChartQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                ChartQID = new Guid(Data[4]);

            System.Guid? EntryQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                EntryQID = new Guid(Data[5]);

            System.String iUID = null;
            if (Data[6] != null && Data[6].Length != 0)
                iUID = Data[6];

            System.Guid? YearQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                YearQID = new Guid(Data[7]);

            System.Guid? PeriodQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                PeriodQID = new Guid(Data[8]);

            System.DateTime? EntryRecDate = null;
            if (Data[9] != null && Data[9].Length != 0)
                EntryRecDate = Convert.ToDateTime(Data[9]);
            else EntryRecDate = DateTime.Now;

            System.String Description = null;
            if (Data[10] != null && Data[10].Length != 0)
                Description = Data[10];

            System.String SystemDescription = null;
            if (Data[11] != null && Data[11].Length != 0)
                SystemDescription = Data[11];

            System.Guid? AccountantQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                AccountantQID = new Guid(Data[12]);

            System.Guid? ByAccountantQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                ByAccountantQID = new Guid(Data[13]);

            System.Boolean? IsConfirmed = null;
            if (Data[14] != null && Data[14].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[14]);


            System.Guid? CurrencyQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                CurrencyQID = new Guid(Data[15]);

            System.Guid? AccountQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                AccountQID = new Guid(Data[16]);

            System.Guid? AnalyticalQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                AnalyticalQID = new Guid(Data[17]);

            System.Guid? AUnitQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                AUnitQID = new Guid(Data[18]);

            System.Guid? BankAccountQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                BankAccountQID = new Guid(Data[19]);

            System.Guid? ClassQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                ClassQID = new Guid(Data[20]);

            System.Guid? CategoryQID = null;
            if (Data[21] != null && Data[21].Length != 0)
                CategoryQID = new Guid(Data[21]);

            System.Decimal? TotalDebit = null;
            if (Data[22] != null && Data[22].Length != 0)
                TotalDebit = Convert.ToDecimal(Data[22]);

            System.Decimal? TotalCredit = null;
            if (Data[23] != null && Data[23].Length != 0)
                TotalCredit = Convert.ToDecimal(Data[23]);

            System.Decimal? ValueDiff = null;
            if (Data[24] != null && Data[24].Length != 0)
                ValueDiff = Convert.ToDecimal(Data[24]);

            System.Boolean? IsClosed = null;
            if (Data[25] != null && Data[25].Length != 0)
                IsClosed = Convert.ToBoolean(Data[25]);

            System.String ReferenceModule = null;
            if (Data[26] != null && Data[26].Length != 0)
                ReferenceModule = Data[26];

            System.String ReferenceID = null;
            if (Data[27] != null && Data[27].Length != 0)
                ReferenceID = Data[27];

            System.DateTime? ReferenceDate = null;
            if (Data[28] != null && Data[28].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[28]);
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entry_Record";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ref iQID,
             Flag,
             RecordAccountantQID,
             RecordDateTime,
             ChartQID,
             EntryQID,
             iUID,
             YearQID,
             PeriodQID,
             EntryRecDate,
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
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entry_Record_Qry(iQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Record_Upd(string[] Credential, string[] Data)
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


            System.Guid? iQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1] != null && Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.String Flag = null;
            if (Data[2] != null && Data[2].Length != 0)
                Flag = Data[2];
            
            System.Guid? RecordAccountantQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                RecordAccountantQID = new Guid(Data[3]);

            System.DateTime? RecordDateTime = null;
            if (Data[4] != null && Data[4].Length != 0)
                RecordDateTime = Convert.ToDateTime(Data[4]);
            else RecordDateTime = DateTime.Now;

            System.Guid? ChartQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                ChartQID = new Guid(Data[5]);

            System.Guid? EntryQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                EntryQID = new Guid(Data[6]);

            System.String iUID = null;
            if (Data[7] != null && Data[7].Length != 0)
                iUID = Data[7];

            System.Guid? YearQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                YearQID = new Guid(Data[8]);

            System.Guid? PeriodQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                PeriodQID = new Guid(Data[9]);

            System.DateTime? EntryRecDate = null;
            if (Data[10] != null && Data[10].Length != 0)
                EntryRecDate = Convert.ToDateTime(Data[10]);
            else EntryRecDate = DateTime.Now;

            System.String Description = null;
            if (Data[11] != null && Data[11].Length != 0)
                Description = Data[11];

            System.String SystemDescription = null;
            if (Data[12] != null && Data[12].Length != 0)
                SystemDescription = Data[12];

            System.Guid? AccountantQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                AccountantQID = new Guid(Data[13]);

            System.Guid? ByAccountantQID = null;
            if (Data[14] != null && Data[14].Length != 0)
                ByAccountantQID = new Guid(Data[14]);

            System.Boolean? IsConfirmed = null;
            if (Data[15] != null && Data[15].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[15]);


            System.Guid? CurrencyQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                CurrencyQID = new Guid(Data[16]);

            System.Guid? AccountQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                AccountQID = new Guid(Data[17]);

            System.Guid? AnalyticalQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                AnalyticalQID = new Guid(Data[18]);

            System.Guid? AUnitQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                AUnitQID = new Guid(Data[19]);

            System.Guid? BankAccountQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                BankAccountQID = new Guid(Data[20]);

            System.Guid? ClassQID = null;
            if (Data[21] != null && Data[21].Length != 0)
                ClassQID = new Guid(Data[21]);

            System.Guid? CategoryQID = null;
            if (Data[22] != null && Data[22].Length != 0)
                CategoryQID = new Guid(Data[22]);

            System.Decimal? TotalDebit = null;
            if (Data[23] != null && Data[23].Length != 0)
                TotalDebit = Convert.ToDecimal(Data[23]);

            System.Decimal? TotalCredit = null;
            if (Data[24] != null && Data[24].Length != 0)
                TotalCredit = Convert.ToDecimal(Data[24]);

            System.Decimal? ValueDiff = null;
            if (Data[25] != null && Data[25].Length != 0)
                ValueDiff = Convert.ToDecimal(Data[25]);

            System.Boolean? IsClosed = null;
            if (Data[26] != null && Data[26].Length != 0)
                IsClosed = Convert.ToBoolean(Data[26]);

            System.String ReferenceModule = null;
            if (Data[27] != null && Data[27].Length != 0)
                ReferenceModule = Data[27];

            System.String ReferenceID = null;
            if (Data[28] != null && Data[28].Length != 0)
                ReferenceID = Data[28];

            System.DateTime? ReferenceDate = null;
            if (Data[29] != null && Data[29].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[29]);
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "DMS-iGld-Entry_Record";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             iQID,
             iQIDOld,
             Flag,
             RecordAccountantQID,
             RecordDateTime,
             ChartQID,
             EntryQID,
             iUID,
             YearQID,
             PeriodQID,
             EntryRecDate,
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
                iMessageText = "Number of effected rows is " + Entry_Record.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entry_Record_Qry(iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Record_Del(string[] Credential, string[] Data)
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            try
            {
                Entry_Record.iGld_Entry_Record_Sp_Del(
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
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Record.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Record.Columns)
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
              

        string Get_iGld_Entry_Record_Qry(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ChartQID = null;
            System.Guid? YearQID = null;
            System.Guid? PeriodQID = null;
            System.Guid? AccountantQID = null;
            System.Guid? ByAccountantQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AccountQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Guid? BankAccountQID = null;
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

            iCore.Gld.iGld_Entry_Record Entry_Record = new iCore.Gld.iGld_Entry_Record(Hallmark);

            Entry_Record.iGld_Entry_Record_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             ChartQID,
             YearQID,
             PeriodQID,
             AccountantQID,
             ByAccountantQID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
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


            foreach (System.Data.DataRow dr in Entry_Record.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Record.Columns)
                {

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if ((dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total")) && !dc.ColumnName.Contains("ValueText"))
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
    }
}
