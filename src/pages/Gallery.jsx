import { useState } from 'react';
import { X } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
      title: 'Sundarbans Mangrove',
      location: 'Khulna'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      title: 'Mountain Landscape',
      location: 'Bandarban'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      title: 'Beach Sunset',
      location: "Cox's Bazar"
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800',
      title: 'River View',
      location: 'Sylhet'
    },
    {
      id: 5,
      url: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExIWFRUXGBoXFxgYFyAaGxcbGiAZGRogHxsdHyggGx0lGx4YITEiJSorLi4uHiAzODMsNygtLisBCgoKDg0OGhAQGislICUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSstLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAAEAAIDBQYBB//EAEUQAAIBAgQEAwUFBAgGAQUAAAECEQMhAAQSMQUiQVETYXEGMoGRoRRCUrHwI8HR4QcVM1NikpPxFnKCotLiVCRjlLKz/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQIDAAQF/8QAKREAAgICAgICAgIBBQAAAAAAAAECEQMhEjFBURMiBDJhcUIUI1KRof/aAAwDAQACEQMRAD8A9KyfFFJ01GVXAmNQuu02MRqDD4YNq5xVOnUoME8zabXEjuJgHtPpOI4NlwX11QomlLVGFgWY6QDIGxLecjaMDZhatSsKBekEZ3dTpWqEpqVZCSfdmNW9zBnlvdo5lM3nDvCFPxFhA/MdR2Ox3i0zjMe13HWV1p0F1BkYVDoJsZVbkREkXHnjPcd4lUoAhSIDKKaMASiJELFzpKkmbE/LBmQeqsuzs+pSrN4mrwpAUMwgx79gZMHErt0HlaNb7IcYetTZa8CpTHMQpVYkruSQSNJmNo88XtRNaiG6gyIMgG4+OMt7LIRRq06tVHVS1OUMA02HvAzYHmYdr9sVvEuIVaAFPKFjSQhlZVD04AZtMzZZM+UHBpjXos3zNPLUrqomp4RkSulZTUekldJI7R2OM7mERVqOaBL1GHN4Z0rYRqJsbXKzMneRjRZXKLX0/aAjOKlSodN9tKgDqJcf9rYd7a0EqUWRqjUXZW8Nu7AHpIk8wtvvGCAw1ev4NWnVFMoGGtBEzBEMQDuwJkdvrfU/axWrOFYCmdi4PKo52JEyxsAANzbFLx3LHOUVr05TwopR9+owgMbbjaAN5nBWW4StOnqpMrKKRqRK6yDKnmF02DeojqcJ9rFbov8AhIq1WfMUFinVIE1CBqHMH5RdTMGYuT5Y1OqlSVFlUHurJA84Bxhq2fzFPKUalCsoUctSQLszQ0iPu9/OTtgn2uzFStRTwUDqh1M4XWsmLixsJPN64Zv0FOjbq/XHS2MR7Je0ZakPEDDw1KmLglbqQOkrbtIxpslnxUTULT0kEj17GItgx+w3IKqPiBmwmbEZOLJCtnS2Gk44ThjPhqEbH6sNLYj1YaWwaBY8thrNiMvhpfDULZLqx3VgcvhasGjWTNUPrjG+19RIcLpTV/atMsN4CrvdvXpjWFsBV+F03bUVAPoDPu7+XLthZQtUazJ5ri2Zo01alSRqYIT+z1MxgENCHTqIAmD3wfQ4xnq0VBSKLofSqkDmUSNRY9z5dLY11JAo0gADsLeQ+mFSphCdPWIWdotb4Yn8P8mTK37XnPw1f8lL/wAsLFn9uX8S/wCouFg/GvZuR59xbi1NqSlKxKeEEZVkDUDKqdQkMp1G5iD54r/ZviiU2epUCl1AFMkQGII3AsZ3k7bjYY5xTQgRUbUH0swKgiQBB1WneD5ibTimSmxMgdpItEyBPTofljzcmSSmuI3g3bVhmqlWo9IElbLN6ZDAqGBFibesmN8QcLrinUkJMjmVTanIGlhN9tMz1jFnwjJ0alNko1XSr4asQq6GfSZBYtZmmBIiIFrTgHjPDKlFkSipZifFG0tPKabN0AABFxe846+LqwqgqpxCkpqpSUovhJq1FiAEJkxJHMrkR8NsQUuKVGULQoysAVFkE6fxTvtBnqDiD7PWZFc0w2vxUZHbnV0KqwaLFgVIja/bAC8dqZTNkCkBrpgLSLapBgKJHUwbGPPAdhNJwHMumXav7rtU0La609T7+rM8fDF/xmrTfLa2AqaVuPO2rpZrb4w+c4TnFSnR0oqlQusVNURp+7E+/udoYnzxpvZ2u1GkKOYAFVocCZDAwGjeCrAyPjtilMCZjPY4vWZ1YwkvV0zEt7gMC50iZAttN8XXC6+TSoPEQNKsitzQtpgRcgy4BiZIubQZwrg1BmzhULpGYZadoCApTdojbndz8cU3DuGitVFNH0hecggkFVskEwbkMY3jV3GFUWkZvYS+by6hsuytSC6v2euS2vUZI7DSAADfVcbYsOE8RenlxpqakQlCNMWI5TMGYtIGKP2hVqTaUYPPKZ3gDSQTYAEd/Lri94RmFTLUxoBiHYg9OY9dzoG4mYI3xk25NGM7nTXSjUZSirUaJhVnR27XUAAeXfFx7JZ1aA0vmEYEagJEgtoIubmQT8j5YpOG8NqZl1ZaZFDmgMdrGIvqABK2MdTjS8B9nxTd2qKrC6rIBMD73YA/h6WwIQlysDkaothhbERbDS+OqheRIXwwthmrDGbDJAbHlsNLYZOETg0LZ0nHMcOODBSNY7HMcJxzVg7CPx0NiLVhFsagWTeJjhqxtGIhim9p+INTRURiKlRgFIMdRN+m+/S+A2lG2DyEfZ0/uh/pYWIPEzHdf/yKeFiHyRHpmJq0nfwCYcEMgCkD3Z67AmV9ZHfFrwXwaVLWTKhjrSJJnUBY7LYEk9DE2M1uX4a/iKsrqGnWhcqSbmzQbkBT5iJxCOHnxCvhVRDvrUyraZtIixEM0iQQZE2xwJOLtIpRtsjxqjSQlKLHQFs5kqqyoYMd5hhA3seuLXL8aUqxqxrTmAjeQdMAb2j54zfB6opU2GqJAfUyzIgCL79DG2xw18pqb7RdkKeI8Q0RpmQPdi4/Rx2KTSsSi64fqObVzdMwhrraAjUgKRt3ZXRpieW84F9o+FpUzuWNLSK+rxahNwKdOAOXsXba0nFdU9uaPi0jTo1X8NaupaaiV8QJpEzYAgy20i2J+A8WqVGqVwqGvVOlkBhqSJPh0ypAIkc87meuM5Reh6ZuXeN7euMvx5qFVn8RyChvoeGCoGlgV5lM9rnpiSs5qM5qo1NlUrEjYQTA/wAVx3vjCsKtTN+HrVbmqW+7BAdSzRIvBi8H0xsmSkKkXPsq1Za1ZCYZgakPbX4YUNpYbOq6OnftjS+yfDylIO6IGYq6sBurKpE+YB0+gxVcZy6/ZXr0yrVaD6wwJgq66Hn/AKWJ8tK4sM5xvkFKijWRQHYQsAb+YgfOcaElEMtlhxThFOr93e50wCx6Sevb4zjHcJTMFzl106CGTS5EFAQZMWDNttcT542FXjVJEVnbdZtHMwEwPU7eoxT1c5RSalSsnisy6iI98qEUeSrAUeV+pOGlxbFVhdfOVxUUlIDdUO5INnvyzBuJ3F8HZHMVGJLqEUHSF3Mjz6jt/PGH4pVq1qiJTJZ0A1N0a+4H4bgCYuRgmvn1WpSpgvpKy0CTP3jB3Ykgx08tsKsttmo3DPaZA/UY5rBxnlrioNKrUhWBJj3muSbdzFvPpGLLhFMLSAE7mZ7i3ytjoi7EYdqwwtjunAfFM14STuzHSgiQXgkTHSAT8Njh21FWxdj89nFpJrb4AG7GJt3sCcPytcVEDrJU3GMHn+PPmAqk7AjUoA1uSCBtaykWvt3nEnDeOmhzvTYAqVQe8DJJW5adNugxyL8pcr8DcTd4ROKLKcf8R5j9nBIUFbjux+6bHrHznF5l6utZ0lTsyndT1Bi03GOmGWM+gNNEfiidOoT27db9sD57PpTjUbmQF6k9IGKji+a/+qVOZegCwGZu4M8yhSbnrbEnHOFqgFVaXiO0BpJiQJBEXW4uV88B5O6CkXlOSBqgHqBcT+/DczmEVTrYDlM3vG1sCcAzmpAlRg1ULqdljRzMQAL7x5Yk43w+iZd0Luw0qAewJ2kSOpOBLJ9bQVHZU5bjoRVkHTBAUKTsYBZuhJMx2HmMZ7jHFlqsS6KT9xtR1AAkkQYgGQP44O4HmaHholXWXZ2ChTZSQZLDUARBAvPfpiu+ypWd/s9LkZhAdoLkC5P4FtAjrPbHBkytrspSTHf8P1f/AIyf6o/hjuBfDqf/ABn/ANU/+WO4hyYx6TxDLUKdP7XWoa2ZiwIMHSv9lM9Cqrv1aOuK7I5DxCawOquQXKzHjqeZ15rRfShJGmegOLbjzPXfRTE5dAByiz1ZgQe1MQf+aO2K7hObOXaqSnNM6Z6NAJB+7cAkGxvBtjsT9hkl4LClwGhUQ1Ec6j7rHenBELp7rAWD2vjJ8YR6uY+xUJFLau1MCwMO0jreRA6x0U4ufaXOVMtT8egwD1ahR00g+IxVtDhRcVBF7SbA9MWvsvwMUKSswPjOA1Ut7xc3vPVZI+ffAvlLiHS2grgnB6OVpeFRQU1PvRuxiJY/ePmcM4v7P5fMwa1MMy+619QvMagZiekxiwbDNeLcRbKDivs/FOKVbMhCAppJU12kXXXqMruVmCAQBMYr6/AaS0qmYVqlQ6fDbU3vhQacRA0v2FosD5bBfmf10wPmKDHUUCsGEPSawc7SGE6WgAGxG3bCyiGzG+z2apVA9DMEhGCourlDhJMg2Bixt1Bxzhuc0CpRq1dPgfsm660JGh1UXJYMbRJItc3vRwTJ1lfXTU07OUMrpkSzEbgkiZ2kE74wWaYDNF1cVAtQLTqsb6QSAxNyWSQJN9Ok9cSlcEjJWaPK+yVRiHLKoKyiMpLIZF25o1HeIsLdziw4Z7NUqelnAd1LX06V03iFuLyJMkz2xbHPVKdJWdddSFBVTdmJCgARcsTI+OODJVXkuSqwQKZ3Y9C5UxH+ATNpPTFYqItMzvD8hrr1cyi+JQ0aQNceINrL1EQBJix8sA0qmZZ9TU2qhCDpIiF6KDf7p26W3xvMhkxSBC7XJAWJ7GBsYhfhgbhQLaqjoVeSpkbr3+JHr3weIKKf2ednRWqEKS0KNJBhYj4QCPh8MXVLJhRCiBJPzxKMioqeJ5RHSe8bT54J1gDsO+wHxw8XSBxTKniFdaSFmIBg6QTGpoJCjzO2POOL8Zq5llDrKBtSgcqi0MpY2YxqG+4MbiNv7X09Ry37TSnitL20RAIJmze6w9fMjFNnMhljXenTYh2ckwCEpgJIEjlgiSWAm8z3jkbnpM1UUeao06YLFzWqMNKDTpdAsgEgjlUyq9yQfXBeZoaqZJDuqwHcFQGrFecyOgMrEbhR0JwXxfK0qdOrRQVftBWmYZG1FSwbpdmGnRPXTOIlr0a9GpQDq9Vh+zq6IAa7+HoYgLtBfzO9pk6VxAkZjJ0lL09Kgy0QxFxuvM3KBvcm8DGs4MKnjh6TBkNR1Jg3+6xGojre4jbfFNwLhTZiqBDhHksupgqqIm8SB0teT2OOV/aWkQq5eiq6V0oEeLEMsNAAdgzFh5+s4TH9VbGZovaGjU8RqtO4AVWqLcaVDa+p5vSLr1wZVpJWp0qnjFqaaRVF+ZTOq4N7kEemKvh/H0ouabqdPgUQVa12uXaRDE2v2G98E5vi6vS8GjHRSVQQogkfFVnbrOOmOSL2DiyuzXFkV1o0EUZdRrMnfSCzCZveLbzgvP13zFJqn9q7qQKSCDThWZmn8OqOWZ7nri+y3sjlgAVRTBWCREAEnzibzfD8v7N01cOuu66NKuQNHNMgGIeVEeXXA4S8vQTBccytKmtI01fXJmTZt1BAN4uTq7YoM5XClwRpeSt5lIkXtjU+09Sk2aFOkr60WIpuZIJsmto8MwSLfht3xRe2uUqU6mltL1mLI0KFZg5XwybneTzbk6h0GOSeNXY6RlPEP4vof44WLSKnet/pjCwOI9HrZ469FTQcLlSg1K6CQ4sakA8rXIlpn3ovilzWY10hqc1GJXSxhYdy2pDI5Uv5x5bYD4x7R5OqopUcoBSDA3lWYgswEAwoJYmOk9IGLPhXtXlWoNlqsqwV3Uqvu6QukA7kqAASZmJxRZIttWT8gnEs8z5rLZV2DGndiZANVwW38gEv5ntj0Hh+cXT4ZMMkAg9rAQfvXIEjvjz32f8ACq183xSquqmXZaU7xypqAF9WmLbyTAxp/Z51ZWq0FsxXSzkbWZWdRdCedehNrXxbEqtmbNVpOFow9j+eIyTithBuJAimdILG0Bdz0tikSpXJpqzhQjc9zLDdZJFrWt1n4aTHRSF7b74FWais4hRVqKsZ0gc5UmfDZWmDuRq0/LGV43wwV6QXL0iBTVmVtgz+9B3kMsDbr5Y3VPLKogbSTG8ajqMdhOBv6pTxTVlhIAgHSLeQF+m/bCyjZjPewvEBmEoqwIfK0dDA3hyfDU+ZCU2H/Ucax6o1KnVgxHaFifzGMfmAcjxRWt4OehDty1FsDaPvMvwZsXntPOmigOnxKy0zzRIIcsPiARhMctNBZzMcUVllHAvYkTNjAMfA4j4dxIltD6dplSTeTvPkCbTi1fIUzMoCN77D9QB6AY6aQkcottbb9ScWBQyrUCgsxhVBLWmwubDe2MT4r1alSrmNa0IIqBpCUSART5d2PNM3AYGdsbq/pjLZj2fqV3d6whRVcqoIJNMqFW5kAB5qR38zgTViMyGbyppFBRepmqJ0tEEqdMMwYA2uAbWj6zZmstLxGWgGWosmbGnqUg6T3AJFwYAHfGv4pwWnl8sy0ULFitMsWMjUQoblge/BNokycO/qvKUaaZaow8REb9oxBJNxBLfdIJGnaB0xDgosOvJnafFKubXxKuXRnqsKKOFYlNIZtSkC/MwBIYR2tjJcTo06LstJ2ZVZl1xpBiN5Mzq1AjpHnjecE46KjpTzTgBYJOiQXOrUp6aADZgB54ovb/hgaqa0wj9FEAaSAYnYzpmPXbCOpLQyA+HZqo+Qr1qVQeOr00OolTBAgKNrsSJO4TtgTh+XOqhVMu+lTSXSoK0zOltKjTOvxIEzAUmMd4bSbKL9oXQV8MVVDMWWo2rSacCzECb+kG+LvI5pPtLVqFNq2YoikzMraaJqONNYMWvpgIViBqAvE4yinGgMpalaiaiiqSuoVFdvxFp0Fj0CvpW1gPTGy9nODKjJQcozQKggnUAhMkEboW0gG/vYo+OLQXMNWSjSCIwLa6jeGxqTUk0xdrabCALkziu4dxLws2fDU0qTCU0oSoZQHhB0pnmPW0XwYLg6ewHqfCshUX+2q+I8BZAiQCSCQLTc9thg3MZAVEZLqHBkgwRPX8vljHcP4gC9ULr5iGqhbaTIgnVbSYIsenpjdU61pNrSfLHSpNoKPLk9m6tGu+ZrGm5XXppm4hSAHa2yrN5mdPeRQca4ZV8GpmKp1VaNakImS6tUQG/QamWCOpPTGz9oOLZSmKymvVq1dZnYeHJFRiCYsFASR3I9KfjdQPwzMVKtMLUrNrSVh1mpQOnV+Hlt122jEHxCtGB/rZv7pv8AU/lhYt/+Bh/fN/n/APXCwlopyQLwvhgLJoqJU1AsyavDIgFiJEkGARPSN8G+0mVQZXLOtPR4xDUhOptVlrDVaBOk2Ebd8R0/aSpQy65RFCQzMz6VLOHkwCRKkNJBB8tsPzHtI2YrZerUpIBllCqsQpvJBXzOkWNoxFSgtkklZ6PwOkuVo0kc0mWAtMEAFiS3PqNtJI3i8qSe5vB84iZuplxRYeJDaySZIBMRFgLjf8PljzV+MDMV6BepUhRpaygoDJOmNwLgDt643fDaE1auYy7q4CU5bWGa8seUErp1ESTcXjbHRjyqXQPJrc9X8NGcgkKJIW5gbkDrAvAvinyXFqr1QhQQPfKzAI1rYkQw1BTI2kjAnE894qIHV/EWooDKdHhuzQFY2GnTBmDIBsbYtMjGsuwWUUoXGoAHUWhZGxEsY7LviykmHZZYeMC5zO6FDBS4M+6J/Lae+3eMcynEFcOSCulil/vdAw8j0w1hsJasAQpmTtbEoGKDjVYrm8tySpkSCbFrc0fCO84tM9nkRW1ESBOmd5mw+RwLCZf+knTUy5TepSK1VOxA2aD3082/3cNy/Fzm6OTaU8QVGmelVEcTHmDqA7MMHcGrrWqOGPJL005YU651iZvZQBPYxjylM5XyriitRooVnKdAIGktcTcQLnqMc2SSjLl7Me9B7XEHqOgwxmwNwvMtWpLUNMpq2Uj8h2OO5euH1hZlGKNaLiJ+FxfrjqTVAJZw4YjqPp6Em1lEk/rffCzmaWkAXPaw3jv6YLkkAbxBUalVR2Cg021XiAQRPcCceScRyhL6Q72WWLy+qpAU3kadTERq3ue+PRc+1KutRqbafFUUHqG4RDqkgfdmfeMDbscZnjWep5Z1pU1JNGq7l2usNBUkk85uL37WxzZWmrC1owuZzjUGdZBqLyyrWU2IuD3BHxxAvtFUaitNqxPhOCiadpNzvsCNvPFNxFgHaxJJ5wBp3PQG4EwRhmXMnSbHpMQStot/tIxBRSVoKiuz0Rsz9oyNKglRRUFZiC67KS5jURCiIJtbtOCfZniTVkfK/ZvBqoQtRxSJ8MJycyAbe9MkzcxacAewuSd87UTLsQlNTU1aToaQsDVJKsQx+Ab0x6Fwrg+YU5uusa6vhCmoYiAk7gjlcEmwJX8sWjfZuNlRlvZz7aK2vUtSlmCpZ15XQHUoiYPIQD8PTF3xv2ZpmkipVFGrTbXQqNGlXCkaSthoZSQVti/XMN9nWoUYVGRToaNQdgLNptIO8djjD8fyWbAavVcpTL6qiU5LldKgASsC6x2kjFGw8aIP6K6HitmXfVqDUhe/KqkAE7k9T8MW/ttxKtSCilTOlTDGCBMAiI3EdvTFZ/Q64L5xQw5XWFU6lKsCQwaBq7fDF7xvjmXFQJXfRGoBhzKCDGwvqMG2JRlxhtmktWeZZmnFEvUKMzsUaTIXUyOQRsC3hyLnczgn2s49UzFQpyFaQer7l1DQoWbhoJgHr0wFx77KSxR6lQuLAppCEkF3udxcAf4t8VOT4ufDzAPN4i0qWsm4Sm2pRAEHYz8Mc6ye2Ki0/wCKm7fQ/wAMLGYg/jP+XHMa4+xtFvVoh+uk2hon4Hp8TgHNIQopsII1XPUscHZSstRQdrRIIBBH8xt64HzFZklcwp0EACoBMf8AMBt88cuPkvqRi2tA+UzDIWOoSbAkao03JHa/0gY1fs+1F6RhnpuroGCspDAFY0zcqZaQfdOM3Vyc6WU6kDKU07EkGZ/P5YewIfxE5WF4H3/XaCOkzi6kkx7SNln1AqeL4xbxW5yEK+H4pJaSRDCbWAnSYgY9L4XkkqUEqONOpNICkgUwwCsseovIsZ2x5zwr2lyudWkMxTFJ1qKahjTTcKGC6ouIcyV2s0bnHofDM6j0NPigQ7qpUkhzzmAW98mGOmbQO046oNJuisYph75SjRpsAVpoJJ7DWTJ73YnFHwjg0USzF9YN9RiIiBFgAIPp3xa5rLLUADMXqFQ5pa9OsbCYkaZmxkTjNcd9pMolemmt2DMwqhJ0k0yUqK46gEmRth3krsLiizpZUPVg6fFEVGEqWIRhHWRqHfp2tis9oKK+L4nOQrg8zDSBcEhItEkNInBPBPArvUal+z0KripSYljqeqhv1BCC14nywHmKlQV6ZzDQAAqqpJNRX2MdGNySRshwHMHHQ7LZZ0d6iVWVFZToLWUNIabQwJAsBJtGPOs7TDuVdYJ0oTEsdI0A+ZAA9euPSKnFsvozBFFQUlw5OtSwDFQQOqnsTe+MJw3NrTrh6umrALJPMHaxW5255M9CSY6Y5sr5NJG4+D1Dg/GUWgfEdg6qr+HUI8TQx0UrC3M4KiJuY3wfkMq1HLKTZ2PiVOsPUOp4G5AmAOwGMDkeI/a+IUcwcrDKlQimNqqrqKGWgEKxJFveSwnbX0fa7LswonXcgSbgsYKrI6mY+F8dCmPSH8RrNSUO5BZJexJ1AnS1ugutt7xjA5/itfOPddKLuQIidoB9Inb443XtjmWy9MVaY1OtOrJK6hPJp1dgGv8ACOuKelwjwczl/DUFDops2r3veEN+Ihgfp2xPIucqvQrjsYmR+xKMwaqe7OleUVbcqSSRFgJ6EnGLzGUWrU1MPsqVOdPFB0iPe0mx2hgCNp3jHrPF/ZalXo+GWZYIIa5gKQYAt93ltjA+3eQGhKI8aq9KmarM3MpUAKJPS0k9tWNOOq8CyhRVUPZTL11qZc16Izb1f7QtPIFTSF/FqaRA6Am1sVi+xLfaquXtTq0qVJgEKhdLMi1GMmAQpLWO4PfAOXaF8cMupKg0KTzGBBa0kBZFiBq2B6Y2vG+O5YZlMygarpoGi5ZQvMxAQwRcKb3HTAjkVbMuiX2Dyf2bNldU0atWtlHDX1lUD0jAtHJWURY3m+PWKsBTO0XHTHh+T4/UUUqa0/2y1PFp1GedRqMagDDTeC1Rd/vN6Yvct/ShmWWTl6Qix5mMxvcC15tgPPBdjc4pbPRMllySBUVISNEGYI2I7EA/liTjOco0aReuyqg6nqegAFyewGMPlv6U6egmplyKgHKqPqDt0E6QRuLwYx5x7S8erZuqalVyLkrTDHRTG0KtptuYnBeeKVoEsqS0ScX48Tm8xUyhbLU64EgEKXA6EgHTJmw773xWuzhFBaAgAAknSOgvexJPxOJqeWUAA77CR6fICDiGvTMKJm0E9GPUn4Y4p5uejnlPkDsxdtiQARcGCT0iL7b7YlqstrgWBNjeOnx74Io0oWKhaR2aSPl03t5Yp67nmuRYjUJJkkAW7x+/DY6k6QYbLWKf4fphYqfBf+8r/wCQ4WKfGvY/EdXoeAQ9M8olQT903sQQblT9cGZGuKwZXS1xMSFIHcmYNpA8sNV6zIVcK9Mgg3hiFM+qmQIxX5yjpKlC2mYg+8DbvvPQ+WBVrfYvffZBXerlammxRrgTKsvocWuTzIePDUH8SgnUvpe+CSlOqhUjWANp5wY3BH6tjM5nJtRfUpJUHlbqPIxsfXfDxrIqfYyqWvJpGo6W8WGAuGAP1O+1562xd8C9pq+VipSPiU7g0nErcgkggypMbjubHGY4dnVqxqBLhQSdpHcX+BGJauXA/aIxBPl19Ph1EYmlKMt9iq0/5PZfZb2tytVlaXFUIVZGJLXamoCdGWebuL4qeMulWpQpAItO/wC2UnlClg6qJEyC/NEkhSemPMq+a8SmYuwgsv3hGm47jfB1P2h8QKuYAc0zqRtI1K0hjJO8kC3lGLPI2topzdbNRnuLVsvnM5RosESmgpJ3VUAJgiIYvUYBje4xT5nNVTULMxvC61Jht/vbksBvuR5YZms+arJqmAzExuS5Bi/oB8sajIZhMtla1GrTDOW0VYcFllU0hPMSTOwO+Jcvkuhrsp6VGrVLeGpJRNRHSAIYx13ERiT2fRDmmYiAaTuVYAKGUKsCJ5ZF4uSW740/sv7Ps9KlXUUwxLaWHvBLo5IMr4hBIjbe3ao4vwtKXFaVNSNNM0zBNtKXi1hbScUx4+KtjxVbDeNfaaGeSHR6q0XZZBAKVGcuCFEKwgm07Yrs17QGlXNVYFdQBdBpUiRJE76SNuovi29uuPUqedpV0qB6a0xTqNT541NUBHKdyDt0nGHzPExLsoPMCq9AFYljq3Jt5xIvOBldAlovMzxqtnCUL8zgIlIA6GJt8wYMnuemNLw/2mpIo8auBEVCQC5dmCTpA6HntEg3x5iagMr3B8pi4+s4AOcMGCLwQDuAJJsP1v5YTFKatoRSPVuIf0omWGXpCL6WqGCR0OkHvNiRaMYXjfHquZqGpVchiAoCyEAvACzAvv3xR+Oy2YiYGy+XnvvhZPNEtBuJESt9xH69MH/cl2xG5NklKpopwBcwT5d8Oy2Z5KoIsQrX7q0D6T62ws1WGo7T0n5Hbvf6Yny1HkrMAdUADeRcbDcmPrgPT2aqZyvXOiiyMrMFY3kDlY2O53Ij88MrZiarkMSuqyqLAESNXSb7AYH0MUWkR4YDEsYvBuI8zv8ALD2pBBZtQ6gbD4C5740+NUCTRypRLNM7fQbwALfDE2TyykwWYeQAFvgLDbbHMvUKqSqxNwSRv6d46flgwsdE65b39O+2wHw3GISclonsAzrKWIRjpBuZ6xtOO05gLsQSTJg9zgmmoJMLY3J+JNh5nA9atLSwjz63kfkMFb0FJEecr1I1J7q3I+9PkO0x88NoMQoXTqq3Z4J0pJ5AZtqAnBORpwZmRfRAvBiCf4dYnE7vU2VZnzAAN7tPkRc/vxWMlFUhoukBw3cfP+eFi0+z1f7xPnhYX5BbKwVhqDMALAF7jrYnz6YlR1caWaZ7tIkHVaL/ACx2rTIYalkzytsPTsCLmPTErKQAVA0je24v5Wn+OE5LwLZQ8TyzUX1K3KSY8vLufXqMOyPFUutRAwb3iDE9Lxvi1IsVqLZm03+9boenwIgYCz+RpwS1L3ROpJB9D0n9TjojJPUuyqknpg+Y4W1MirlyaiEHlFzHW33lMfLBdLOympUFrMgkkegjb1wJRqNRIKPrps4sdx0G8fTtfFyckGh05KsQ0AQw6yvUdz5eWNkaX7Am/YDmMqjNqpsVqWIKgx2PX1wUtEkrCjVO2mTeBqBj0JHliGrTgiwBvsdxEmDF4vY3tjtModnCmeoJ8zsfyv6YnujJiGdexCmQdQIvBUgg3tc9DjWcOzRzzEZhwGan+0aOaVMkqB7p0RyjeAIvjMU6S2YEESLQQN5O/WJxzLcQehmA6MVZG16hFt1FiNiLfPDQqqRWO0eq/wBHvFcuNdJXNP7qpWeCbvGifcN1ld5BMDGR9uM+lTMO61fEUDRq1aphYaGFiobVcdbYir5vLtRNamioWZlZFqtq1MAx1z92FeCpnnkmcUWftQp6LEsdukah1nqMVlK/qMnehZurOXMf3igAAAKAF7W2xChJQQYJAvAtf+G2OtbLDcTViOllE7+uBLKCTcdyYAj9euFcbSQktE+ZGqOsiIF97ifpgUN9QbR+7ElR+VQAJB9289TsJN/pgRUbUARYkC7BRc7QP34aKoVBObqEhD3UDbcjlJ+QGBMu2mokSZdZA6QQf98G5+gVUghdIMKAbyLmD1gQJ6zh2UypQAvuRIke706dSBOCpJIPImlJ1HSSsxfzY9Ot/hthDiHPp3MWUEQtoHfpJ2tiE0XulMLIsSVASlPfeWg7R1xLluHFAWs1Rp1dPWOw+RxNqPbFddkitNmUOszBbcj1sccJVIVUmQDJG3bfciPXEiyBYLq7Sbx3PQYrqj1ajeGAVIPKQQbnlG34hb5dsIochYxcgmvmI00099gSIFhJ6j0j1xLlKIprJBJN5+RmBMR+/CpZdU1uD4hgSt+UAWE9TuT6HpialmmgNsB7y2MbkSegO++2Fn6RpLwO1gaQVIB78otB+dscqUAShA1agQFn/Ex1GRZQpmOuFmsqgAqVmHh20qsiekWv59cF1mUOwHKZWZ6DYCen7sTTroC0gFvELXva7EnSCLepFoAAG0YkpVVmLILFtRux7knY/QSMJaknSVMdht5SdySCcNfMoFZysxYzJ7m/3R+/Acr1QjYV9tP4B88LFN/xIv8Acr/lXCxuEv8Aiav4LY5YMhgMFgXBMAeamenUXwOckVI0ObbkGRFtwAYgTB3Hxx0cTgECIF4Agk/DbecPTMEmZg2YGIB3A33/AN8CpxBUkD1arCQApmy30meo5tjf9RiGhVQ2KlHAuuxPQCeon9+LDOEshB96wRguqGtBJvy7ifM4rfDWqAHJkdTIsLGDtEyPji0KcbZSNND2yVPZZQiQQDO1ieog3k4hp6svUYsNVMxzGAdXQC87av5YsMtw8KvKQ4XqDeZBEi+o9NJjDTSpsoJVoOwveDFxHcdR33wOfh7RuVaYWj06t9QZT1iLg2Bt8jHTAGcyKqNSiQdw26HeB1j0sPlhv2UKeUkD8M8p+UgbyOhvtgyjmSsr92DvJsLETP1GE/V3HoHXRWfaSFAJMgHeCACZ6b7YnSsrgqws3cbGbAfGMTV8jyl6fu3kMbgnsCNtsDpRCcxF9JiBKz3iem9tu+LqUWrQ6lo4lIUwRqJOwkWUG4Hbtg2rTJytKQCyswtedTMd/S2AcvvHQkT5/A/mMWToxpLpII1PqvcyZHTpcehxh4sAzNRRTpyTcsT5ktHbsRf0xEreQgdPyj4z9MSeE2lZB2MACQYjytfv2xxsoSTCk+okhvS8DFE/YJMCrVLydj539ABfyxDpIjl0k7Wmf54sk4Yx2AHSxv22H6GDaPDlpgyTI+fqCennt8Zw0ppG5IHyg1QCNdYLMb6b7k7AwO/fBGumhudbkxpTaepnrA3O17Yiq1JAAAABgdFaxNz96TuTacE0aHL+1G5iAAZPS/XqLWGOebXZNkZqVDyrSUIOsgKDNovcz+WOEWuhiOrfePTfc3+GGV6eoQFcLaNPSQQTvvFtsB5pZOhabBiJEAgxYkk9D3OMqkHsbnM1TAI8NdW0bkm3UEiPzw+lUpo/KGd15rAgKRcAAjviTI8M0KRqCzuyjU89gT7o323xKlIXGpzeL+8eu8bRb4YZzhHpj8uL0Mzp52AUaZtJizQb36SPrgnK5GJ1qFvIvJMQBN7eh74Ip5HQ2uCTpUCWJI5QOUbsx79MSCgzkh4Eg8vvcu3v7CYuR9cSlkT/AKJylbBUfxTrgMi8qsRPNaI9JmY96OgjEzEAz7xmy7DVtPlbrjj03U8oXSBseg/wyN9v3YB4kayoWUKFG82iPznCfs0kxe3SO8R4kEGozpmANMTvJjtJI+GB+FtVq85QMAORLAEm3W1jEfvwFwrLNWqkMpdR0Y2LdAZ6Ec3yxoqxqNIplAR12gSRaN4Hp0GKZKh9V2NJKGiDTmP/AI//APLCw37HW/vl+TYWF/6/9F5MxlLNNEzNwDO59LWFsS5rPu6rLHqAOkTJnucTHLHSUAtq1SO8RHp+/HFyciCI85x6Ojv4WTZbOVlVSH5dxImD3HnbBmX48w96Lm5Ag7Df1t9cA16B0IPw6vUyZ+mG5PJvVZKam55Rv28sK4RYrxIvqfG6YYHQZsJIEkWNvOYPa47YNGfVhqVwTF1mI3+MwNrj54xVWYXt/sT9cPeY0x0HbftHyPwHfEpfjxZF4UatuLK6NeOoBAm28keUgb9McyGcRh+zcbTpaA3nG97nrfGTpIQdJkCDbpt29BgqkIUiZEBrRaRuPOPnOD8EaozxLo1PDeJB2KFSpUmfIbfA9O3XBJygaSkD4+nlaxxiDmGVrn/FI6m4v3xd8O42pMNym0EWB6bATH8sc+T8etxJyxNdF14ZAbfVsJ/UbgGcT5YKtJgSJUFzfb3Sd+9xhiVgVFx1GqBEyLG+9vphygGLoNQZSbkEbfKMTxtp7NiuwKstemgNIq3vNpInUpcwQ3fcR2wIOPsrFKlG4vEaT0uQem9x0xZ8PisrODp0u4XUIMMQwm+2on54sGDFQrgVFtEkSLTE7i8YeWWKlxaGcleyjPHqGknTUtbTA5u0Xt3v5d8LJ8JIEPVDOxloeb35R8cSZ/hVFjEkEkbmYv02G9pjvis4lwA0qoXUAWBanBtEwJZoAOqd8PFRaqLoZY019WX54ftaYBi+079rR137b4ZWyk85hRBHvHbfp3jffFNWBjQ9VQ/KWaNSsSTK2kEGbBbWwLU4lXWQXg3EWEATsOn3b4HwT9mlgkjR/ZqhFpvO4NvQdBtjqcLYCBbvPWe5Mn+GK/2azNR511eXVsY1HYm/QXHQ9cafw22lVmOnS/xxy5pyxS42QknHRT1OFMPecAH5/lc/zwRk8iiFiA0kQWqTJ7aRvE/PBCoqC5AkyPz2949cA5jjFJLAgSDAF5Pbrvt8sJzyTVRQu30HVCgubmB6Wjp6kd+uIHciZMk2EAW6RA6+WK48YpFTqMDtPSwv8P44r8zx5VkJBM8s7T879du+GWDJLwHhJl1XbQSS62vJj9fHzxU5yn4pl6hVYA0iJuJHkO25OKf7RVdtRidJZDHLKzt5x0wSnEhMVBqJEknoTfbttb+OOyH47hvyUWPjstKSmB4YJXrsL2vbdv54dmsy2mBDSYMSCD5xsPiMCZbiSVPdRjBgAECLHa4m9/ngmvlZcMzlQBZVgAi8nuRBPywko/b7Aa39gXxKvb6n/wAsLBPhp3/7/wD3x3A16FtA/wDVovz7/hhgdpIlh+jjqcNOrcN6x8bAmLRgmtxSrEilSUQLqoiD5QS3+2LnJZyl4Y1sXeb+HlwoCxvL7mYsLYf5Jpdo7lN12ikqcLYjePKbD+WDfZ/g5XM0nkGHBIn4WOw74IbP25aQbqZYLAgdhi6yGgOjEGZW2mRPa2++OaX5WWLQks0rMJX4S6zySD1A9JtgH7OJgr1iYxrczTzIqsaRplCAArmNJ7xH0xFUTOECEy9r7/u0xjox/kr/ACkh45Ivszpyo2INgL/QSMWHB+F631EW8N1UNbVpUnkU76QJnYRGNJks3Wpsoahl9tSgc7ETALFlskze8xA74Ly1JZ1kh6mipJKxuj2WLKJJgdJw8/yFFpexnOFpGDHCw4/C0G4X6+XpjnH/AGdKVmOXGpQFlQCSG0qWEdoIafPGxOTK6f2TA9ifSAcNqsfFVrDxAAY6Mqj91vhgvPxDklGKMZksuz0swXLUzTFMkGw530SQR2+k4jy/GHptGoVBP4iY3BPrj0egeWpJmyDcd57dxgLP8SXLoXNMNeAsAST6RFsSj+ZCTSS7Oe4vSKXI8RZtqT9JChm3tIIG4F/hietQZhLrUqDoNLAg+sTFt/XzxY5P2kR6bVL0wpgjczuB8uuAKvG8xWkUVqK0DTK2j8RY2jyi+A4u+qM8Ox/D61Oj4jVMm7syxSLq7GiRqllsb3WNtje+Lfh61WUkln0hZbSVDFj0DCQLgX7YEy3DKzAmtUPRVCMwKxJ3sCTIkHaMGpw8ihWCdTSFy3R2Y3Lt9LWws8kWuOi18VxodlOBUlrPXrLZgulSisdSzMAmxIC80Y7xNcuzMTlaIBPulBaABO2/WcBLmWXlaSe7dfQjeMQ8SrShPYjyKzNwTv0sfnbHLHJKU0myXycmo+Ck4popKPCVViT3J67HtETgfifFqgoZZhUINRXLQbkq7Lc7nBmWyz1FZ3ZEoGyvfmMAGx+NhbGhq+yVDRSVtTCkGChiAIdi33d7m2PT+n+WyzxqT0ebrnqoE62JJjrI/PpiJ2CtTJczBuPuzYH4Ak49E/qHKUwCKK3gXDNEdTqNp7x0xz7Hl/fSlSInfqT2A9ANz+WGWWHhG+GjK5DIK4GkTT1KJ0kiqZAMA7+Z2HxxHwnglQPW8RIXwqoEjVEECR0BsfljYUqBDLNpNlAGkReAeg/PBVCifEZiBpYussxAvMcsdbz8cZZfQyxqjG08hqVcvLWJJYsYNj9w2HQ33tioqZVtYAJMsqhiLcx0i03tj0PK5EF1Ygq03+8CIjrefh0OKxeBsKiEEQrrJn3oI6bXEi+DGaM8VdGTyGWWlUqB3I8MstraiCR1nTO0kbHF82cpar0IIHvMwaI25o67R2B74g9o8loqV307lj68x0z6fuwLxWv4WYIC6v2dNh0AsDOnbvb1wZwU9kMmPyWf9ZL/AHC/5G/8cLA/2/8A+4Pl/wCmFjn+P+Dn+P8AgtaNt1jEkScMo0z1sPr/ACwQSPXHkyk70T5ehLTGH/ZlBBG8yCOnp2w0ATMEfTbtfD1mfcgdL3+QnCfbtDJslRDHvEfXHarssty22kEiehIBuMKG8x62xwVdth2nePnhIuV2DlTK/LUaoFyGYk6mMyx7kneLD/bEngMCG1EbiAYsRBkdfnixVgRci/YW+vnh4pL5H0a30xb5JN35CrbtA9Fj1JtPfre/Q9B6Ymr5XxAvvAqQwMC0SPqCZxOaF5xPTojYkfH+PfB+d3UmWTb1IFNFp0gjm3juJi17XOBq/CkcDxBN/h8t8WriNl26+lsMO9owjyJbiCUUnoqqfs5lVMhQWB6qWB9RYEjFkKI7/CMdbMqtjH5fXAlXOOx/ZaXvBWLj4jf44Ep5ci2zcZSDTlxvP1wFms7oGkxBIvBmRIER072wSmom/LsbEE+hMRvialRUbC/ncj4nbEoycH9grT2VfhVHNpvHMTAHn38rYMo5FATI1z3uo9AfPBFRD5/7Yal4g7fXDPO2qWgOfpHa6KRBC+WpQQD6fLHFp6RIAB3t123wmJPX9WwzURvHrthVkkl2HmyT7S0zykxcxci8eRFzgSvltThmZ5VYAMaY6n3dz1M4mLiRYbfH546Ka9APhHwwyzz9iuUmDJTNxEDbp59vmMcRSoAW7AdSfQG/xwWAPOe5Pbyx3QN5vETg/wCqlHoeORxAaVXS+pl0gNB0/kLehxxHWxDmzXDQAQIuSPj5YNqKfX0OIaiSCCsT1AjHVD872Vj+Q/JDWpsXLwYJOkBgQZ2kT29PLA3GKBeCHMBVJ6dPnM3OHNlCosC31MbREXtgV6zTDA2sCTHznHbDPy6Z0RmpFd/Vz/ip/wDf/HCxZ+PU/Cv+Zf4YWK/I/Y9IM0gfdEjrv+frh0mOo8wN8SLI6Y6ZtPz7foxjwOTPESaG+GYgmfhhnhn7v5fryxIszAkjqRAxKR+X6+WByl7Ck/YIcq0+/HoL4nfKKSZv08z8sONQbj9fq2OFr7T3Fh+vhjNy9h4jxRXtPmST/LEgYC4EfqMDpPW57n5/LEiqIwjY0aRN4/6744X28sQvUUbAH/fAdbME2VS0ztuLSPT+eGjDk9FFsLrZ1Vk3J6idvnirzHFvEGhUfUDuAD8o67Ynp8L1kGoxiBCxcSINx37YsqFFaYhUCjy6+vXHQpY8a9sqpxj0VuW4WXRftDQeqqe20t9bYtqOlFCUxpVdgP3kyTsLnEQfuN+/TEge4J+mI5M0pf0ReRjgx2j54cr+R+eIQ6nZp6TPa3a2OiO4xJ9g5EpqADrthG/+1sRP6gj47fvwlB6en6ONoNiKb3Jw2OkYfJ74Tek/L9dsHkgckRsk+uGA3+n6+uJhfr+WG1J/UCMbkK36OJ3I/l/HHBUvfbCZTvBPqfniNgx6flbv+vPGqzciY1BPXHGYeeGFfPHQCML0bkN5ehxxqc9Rh1/UemIy8bxh1J+DcmR/YR5fLHMS+MO+Fhvkyew/LL2Oqb/DDanT4/uwsLAfYrJKOOfd+f5YWFiYngiHTDn2XCwsMzD02/XlhnUfrrjuFgeRwZuvrh/BP7M/9P8A+q4WFjrh+rGiWB934fuwLk/cX1P5nCwscq/V/wBgiTV9/wBdxjv3fif3YWFhTMYv7ziKtsPjhYWC/wBgEtHb9eWJsv8AvwsLCPoKI36YkG49MLCwDER2/XniY+9hYWCKOXb54HzHXHcLBRn0ALufXFgvT/lwsLBl2LEkGA6nTCwsGHY5DhYWFigp/9k=',
      title: 'Tea Gardens',
      location: 'Srimangal'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      title: 'Hill Station',
      location: 'Rangamati'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
      title: 'Forest Path',
      location: 'Lawachara'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800',
      title: 'Cloudy Hills',
      location: 'Sajek Valley'
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800',
      title: 'Waterfall',
      location: 'Nafakhum'
    },
    {
      id: 10,
      url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
      title: 'Lake View',
      location: 'Kaptai'
    },
    {
      id: 11,
      url: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800',
      title: 'Valley Sunset',
      location: 'Nilgiri'
    },
    {
      id: 12,
      url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
      title: 'Beach Sunrise',
      location: 'Kuakata'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
          <p className="text-xl text-blue-100">
            Explore the breathtaking beauty of Bangladesh through our lens
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-semibold text-lg">{image.title}</h3>
                  <p className="text-sm text-gray-200">{image.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-5xl w-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
            />
            <div className="text-white text-center mt-4">
              <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
              <p className="text-gray-300">{selectedImage.location}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
