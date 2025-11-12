using DocumentFormat.OpenXml.Wordprocessing;
using Org.BouncyCastle.Crypto;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Security;
using System.Web.Services;
using System.Web.Services.Description;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Reports
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Report_Groups : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Report_Groups()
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

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);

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

            iCore.GLD.iGld_Charts charts = new iCore.GLD.iGld_Charts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = charts.GetOrigin(
                    iQID,
                    CurrencyQID,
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

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);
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

            iCore.GLD.iGld_Charts charts = new iCore.GLD.iGld_Charts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = charts.GetView(
                    iQID,
                    CurrencyQID,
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





        //[WebMethod(EnableSession = true)]
        //[WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        //[ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        //public string iGld_Report_Groups_Sp_Qry(string[] Credential, string[] Data)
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
        //    #endregion


        //    languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

        //    #region Paramater
        //    System.Int32 iAffectedRowsNo = 0;
        //    System.Guid? iSession = null;
        //    System.String iLang = this.LanguageCode;
        //    System.Int32? iProcess = null;


        //    System.Guid? ChartQID = null;
        //    if (Data[0].Length != 0)
        //        ChartQID = new Guid(Data[0]);

        //    System.Guid? iQID = null;
        //    if (Data[1].Length != 0)
        //        iQID = new Guid(Data[1]);

        //    System.Guid? iAccountQID = null;
        //    System.String iUser = UserName;
        //    System.Int32? iMessage = null;
        //    System.String iMessageText = null;

        //    System.String Top = null;
        //    if (Data[12].Length != 0)
        //        Top = Data[12];

        //    System.String Where = null;
        //    if (Data[13].Length != 0)
        //        Where = Data[13];


        //    System.String Keyword = null;
        //    if (Data[14].Length != 0)
        //        Keyword = Data[14];


        //    System.String Order = null;
        //    if (Data[15].Length != 0)
        //        Order = Data[15];

        //    System.Data.DataRow iAcc;
        //    if (HttpContext.Current.Session["iAcc"] == null)
        //    {
        //        result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
        //        return result;
        //    }
        //    else
        //    {
        //        iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
        //        iAccountQID = (Guid)iAcc["iQID"];
        //    }
        //    #endregion

        //    iCore.Gld.iGld_Report_Groups _Reports = new iCore.Gld.iGld_Report_Groups();

        //    #region Reports
        //    try
        //    {
        //        #region iGld_Report_Groups_Sp_Qry  

        //        _Reports.iGld_Report_Groups_Sp_Qry(
        //                                        ref iAffectedRowsNo,
        //                                        iSession,
        //                                        iLang,
        //                                        ref iProcess,
        //                                        ChartQID,
        //                                        iQID,
        //                                        iUser,
        //                                        ref iMessage,
        //                                        ref iMessageText,
        //                                        Top,
        //                                        Where,
        //                                        Keyword,
        //                                        Order);
        //        #endregion
        //        if (iMessageText != null)
        //            iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    JavaScriptSerializer Js = new JavaScriptSerializer();
        //    List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
        //    Dictionary<string, string> row;


        //    foreach (System.Data.DataRow dr in DataTable.Rows)
        //    {
        //        row = new Dictionary<string, string>();

        //        foreach (System.Data.DataColumn dc in dataTable.Columns)
        //        {
        //            if (!Accept(dc.ColumnName))
        //                continue;
        //            row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
        //        }

        //        rows.Add(row);
        //    }
        //    #endregion

        //    #region TotalRecordsNo
        //    int TotalRecordsNo = 0;

        //    try
        //    {
        //        #region iGld_Report_Groups_Fn_Count  
        //        TotalRecordsNo = Reports.iGld_Report_Groups_Fn_Count(null);
        //        #endregion
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    #endregion

        //    #region RecordsNo
        //    int RecordsNo = iAffectedRowsNo;
        //    #endregion

        //    #region ResultOfRecords
        //    int? ResultOfRecords = 0;
        //    try
        //    {
        //        #region iGld_Report_Groups_Sp_Qry_Count  
        //        Reports.iGld_Report_Groups_Sp_Qry_Count(
        //                                        ref iAffectedRowsNo,
        //                                        iSession,
        //                                        iLang,
        //                                        ref iProcess,
        //                                        iQID,
        //                                        ContactQID,
        //                                        JobQID,
        //                                        LocationQID,
        //                                        DepartmentQID,
        //                                        CurrencyQID,
        //                                        ClassQID,
        //                                        CategoryQID,
        //                                        DivisionQID,
        //                                        SectorQID,
        //                                        SectionQID,
        //                                        GroupQID,
        //                                        //iAccountQID,
        //                                        iUser,
        //                                        ref iMessage,
        //                                        ref iMessageText,
        //                                        Where,
        //                                        Keyword,
        //                                        ref ResultOfRecords);
        //        #endregion
        //        if (iMessageText != null)
        //            iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
        //    }
        //    catch (Exception e)
        //    {
        //        result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
        //        return result;
        //    }


        //    #endregion



        //    result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
        //    result += "\"iData\":";

        //    result += Js.Serialize(rows);
        //    result += ",\"TotalRecordsNo\":";
        //    result += TotalRecordsNo.ToString();
        //    result += ",\"RecordsNo\":";
        //    result += RecordsNo.ToString();
        //    result += ",\"ResultOfRecords\":";
        //    result += ResultOfRecords.ToString();

        //    result += "\n}";

        //    return result;
        //}


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Report_Groups_Sp_Qry(string[] Credential, string[] Data)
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


            System.Guid? ReportQID = null;
            if (Data[1].Length != 0)
                ReportQID = new Guid(Data[1]);

            System.Guid? GroupQID = null;
            if (Data[2].Length != 0)
                GroupQID = new Guid(Data[2]);

            System.Guid? SID = null;
            if (Data[3].Length != 0)
                SID = new Guid(Data[3]);



            System.Guid? AccountQID = null;
            if (Data[4].Length != 0)
                AccountQID = new Guid(Data[4]);

           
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
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Gld.iGld_Report_Groups _Reports = new iCore.Gld.iGld_Report_Groups();

            #region _Reports
            try
            {
                #region iGld_Report_Groups_Sp_Qry  
                _Reports.iGld_Report_Groups_Sp_Qry(
                                                ref iAffectedRowsNo,
                                                iSession,
                                                iLang,
                                                ref iProcess,
                                                ChartQID,
                                                ReportQID,
                                                GroupQID,
                                                SID,
                                                AccountQID,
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


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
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
                #region iGld_Report_Groups_Fn_Count  
                TotalRecordsNo = _Reports.iGld_Report_Groups_Fn_Count(ChartQID, ReportQID,GroupQID,SID);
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
                #region iGld_Report_Groups_Sp_Qry_Count  
                _Reports.iGld_Report_Groups_Fn_Count(
                                                ChartQID,
                                                ReportQID,
                                                GroupQID,
                                                SID
                                               );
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
        public string iGld_Report_Groups_Sp_Ins(string[] Credential, string[] Data)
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


            System.Guid? ReportQID = null;
            if (Data[1].Length != 0)
                ReportQID = new Guid(Data[1]);



            System.Guid? GroupiQID = null;
            if (Data[2].Length != 0)
                GroupiQID = new Guid(Data[2]);


            System.Guid? SID = null;
            if (Data[3].Length != 0)
                SID = new Guid(Data[3]);



            System.String Name = null;
            if (Data[4] != null && Data[4].Length != 0)
                Name = Data[4];

            System.String Description = null;
            if (Data[5] != null && Data[5].Length != 0)
                Description = Data[5];

        

            System.Guid? AccountQID = null;
            if (Data[6].Length != 0)
                AccountQID = new Guid(Data[6]);



            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? AnalyticalQID = null;
            if (Data[8].Length != 0)
                AnalyticalQID = new Guid(Data[8]);



            System.Guid? AUnitQID = null;
            if (Data[9].Length != 0)
                AUnitQID = new Guid(Data[9]);



            System.Guid? BankAccountQID = null;
            if (Data[10].Length != 0)
                BankAccountQID = new Guid(Data[10]);





            System.String Impact = null;
            if (Data[11] != null && Data[11].Length != 0)
                Impact = Data[11];



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iGLD-Reports";


            System.String iModify = HttpContext.Current.User.Identity.Name;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iGLD-Reports";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];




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

            iCore.Gld.iGld_Report_Groups _Reports = new iCore.Gld.iGld_Report_Groups();


            try
            {
                #region iGld_Report_Groups_Sp_Ins
                _Reports.iGld_Report_Groups_Sp_Ins(
                    iSession,
                    iLang,
                   ref iProcess,
                   ChartQID,
                   ReportQID,
                   ref GroupiQID,
                   ref SID,
                   Name,
                   Description,
                   AccountQID,
                   CurrencyQID,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
                   Impact,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText
                  );
                #endregion
                iMessageText = "Number of effected rows is " + _Reports.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetReports(ReportQID);
            result += "\n}";
            return result;

        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Report_Groups_Sp_Upd(string[] Credential, string[] Data)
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


            System.Guid? ChartQIDOld = null;
            if (Data[1].Length != 0)
                ChartQIDOld = new Guid(Data[1]);


 
                  


            System.Guid? ReportQID = null;
            if (Data[2].Length != 0)
                ReportQID = new Guid(Data[2]);

            System.Guid? ReportQIDOld = null;
            if (Data[3].Length != 0)
                ReportQIDOld = new Guid(Data[3]);



            System.Guid? GroupQID = null;
            if (Data[4].Length != 0)
                GroupQID = new Guid(Data[4]);


            System.Guid? GroupQIDOld = null;
            if (Data[5].Length != 0)
                GroupQIDOld = new Guid(Data[5]);


            System.Guid? SID = null;
            if (Data[6].Length != 0)
                SID = new Guid(Data[6]);


            System.Guid? SIDOld = null;
            if (Data[7].Length != 0)
                SIDOld = new Guid(Data[7]);


            System.String Name = null;
            if (Data[8] != null && Data[8].Length != 0)
                Name = Data[8];

            System.String Description = null;
            if (Data[9] != null && Data[9].Length != 0)
                Description = Data[9];



            System.Guid? AccountQID = null;
            if (Data[10].Length != 0)
                AccountQID = new Guid(Data[10]);



            System.Guid? CurrencyQID = null;
            if (Data[11].Length != 0)
                CurrencyQID = new Guid(Data[11]);

            System.Guid? AnalyticalQID = null;
            if (Data[12].Length != 0)
                AnalyticalQID = new Guid(Data[12]);



            System.Guid? AUnitQID = null;
            if (Data[13].Length != 0)
                AUnitQID = new Guid(Data[13]);



            System.Guid? BankAccountQID = null;
            if (Data[14].Length != 0)
                BankAccountQID = new Guid(Data[14]);





            System.String Impact = null;
            if (Data[15] != null && Data[15].Length != 0)
                Impact = Data[15];




            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iGLD-Reports";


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

            iCore.Gld.iGld_Report_Groups _Reports = new iCore.Gld.iGld_Report_Groups();


            try
            {
                #region iGLld_Reports_Sp_Upd
                _Reports.iGld_Report_Groups_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   ChartQID,
                   ChartQIDOld,
                   ReportQID,
                   ReportQIDOld,
                   GroupQID,
                   GroupQIDOld,
                   SID,
                   SIDOld,
                   Name,
                   Description,
                   AccountQID,
                   CurrencyQID,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
                   Impact,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + _Reports.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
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
        public string iGld_Report_Groups_Sp_Del(string[] Credential, string[] Data)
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





            System.Guid? ReportQID = null;
            if (Data[1].Length != 0)
                ReportQID = new Guid(Data[1]);


            System.Guid? GroupQID = null;
            if (Data[2].Length != 0)
                GroupQID = new Guid(Data[2]);

            System.Guid? SID = null;
            if (Data[3].Length != 0)
                SID = new Guid(Data[3]);



            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[4].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[4]);

            System.Int32? iReference = null;
            if (Data[5].Length != 0)
                iReference = Convert.ToInt32(Data[5]);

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

            iCore.Gld.iGld_Report_Groups _Reports = new iCore.Gld.iGld_Report_Groups(Hallmark);


            try
            {
                _Reports.iGld_Report_Groups_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 ChartQID,
                                 ReportQID,
                                 GroupQID,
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

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }

        string GetReports(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
                                            
                                           
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ChartQID = null;
            System.Guid? ReportQID = null;
            System.Guid? GroupQID = null;
            System.Guid? SID = null;
            System.Guid? AccountQID = null;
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

            iCore.Gld.iGld_Report_Groups _Reports = new iCore.Gld.iGld_Report_Groups();
            #region GetReports
            _Reports.iGld_Report_Groups_Sp_Qry(
                                            ref iAffectedRowsNo,
                                            iSession,
                                            iLang,
                                            ref iProcess,
                                            ChartQID,
                                            ReportQID,
                                            GroupQID,
                                            SID,
                                            AccountQID,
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


            foreach (System.Data.DataRow dr in _Reports.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in _Reports.Columns)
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
                case "Name": result = true; break;
                case "Description": result = true; break;
                case "ReportType": result = true; break;
                case "LayoutType": result = true; break;
                case "IncludeZeroRows": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyMode": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "Join": result = true; break;
                case "Hiring": result = true; break;
                case "Working": result = true; break;
                case "iAccountQID": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "LocationQID_Name": result = true; break;
                case "DepartmentQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "CategoryQID_Name": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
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
       

    }
}
